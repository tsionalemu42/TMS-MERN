import pandas as pd  # pip install pandas
from pymongo import MongoClient  # pip install pymongo
from datetime import datetime, timezone
from time import time
from bson import ObjectId
from ethiopian_date import EthiopianDateConverter  # pip install ethiopian-date

# ----------------------------
# Helper: Convert Ethiopian Date to Gregorian datetime
# Supports both "YYYY-MM-DD" and "DD/MM/YYYY" formats.
# ----------------------------
def convert_to_gregorian(eth_date_str):
    """
    Converts an Ethiopian date string to a timezone-aware Gregorian datetime object.
    """
    try:
        if '-' in eth_date_str:
            # Format: YYYY-MM-DD
            parts = eth_date_str.split('-')
            if len(parts) != 3:
                raise ValueError("Date string must have 3 parts with '-' separator.")
            year, month, day = map(int, parts)
        elif '/' in eth_date_str:
            # Format: DD/MM/YYYY
            parts = eth_date_str.split('/')
            if len(parts) != 3:
                raise ValueError("Date string must have 3 parts with '/' separator.")
            day, month, year = map(int, parts)
        else:
            raise ValueError("Date string must contain '-' or '/' as separator.")
        
        # EthiopianDateConverter.to_gregorian returns a datetime.date object.
        greg_date = EthiopianDateConverter.to_gregorian(year, month, day)
        return datetime(greg_date.year, greg_date.month, greg_date.day, tzinfo=timezone.utc)
    except Exception as e:
        print(f"Error converting Ethiopian date '{eth_date_str}': {e}")
        return None

# ----------------------------
# Connect to MongoDB
# ----------------------------
client = MongoClient("mongodb://localhost:27017/")
db = client["tmsmongodb"]

# ----------------------------
# Upsert Modules from Excel
# ----------------------------
def upsert_modules(lov_module_df):
    module_ids = {}
    for _, row in lov_module_df.iterrows():
        module = {
            "module_name": {
                "en": row["MODULE NAME EN"],
                "am": row["MODULE NAME AM"],
            },
        }

        existing_module = db.modules.find_one({
            "module_name.en": {"$regex": f"^{module['module_name']['en']}$", "$options": "i"}
        })
        if not existing_module:
            result = db.modules.insert_one(module)
            module_ids[row["MODULE NAME EN"].strip().lower()] = result.inserted_id
            print(f"Inserted module: {row['MODULE NAME EN']}")
        else:
            module_ids[row["MODULE NAME EN"].strip().lower()] = existing_module["_id"]
            print(f"Module exists: {row['MODULE NAME EN']}")
    return module_ids

# ----------------------------
# Upsert Organizations from Excel
# ----------------------------
def upsert_organizations(org_df):
    org_ids = {}
    for _, row in org_df.iterrows():
        org = {
            "org_name_en": row["ORGANIZATION NAME EN"],
            "short_name_en": row["SHORT NAME EN"],
            "org_name_am": row["ORGANIZATION NAME AM"],
            "short_name_am": row["SHORT NAME AM"],
            "location": row["ADDRESS"],
            "segment": row["SEGMENT"],
            "focal_person": {
                "fullname": row["FOCAL PERSON"],
                "phone": row["PHONE NUMBER"]
            }
        }
        existing_org = db.organizations.find_one({
            "org_name_en": {"$regex": f"^{org['org_name_en']}$", "$options": "i"}
        })
        if not existing_org:
            result = db.organizations.insert_one(org)
            org_ids[row["ORGANIZATION NAME EN"].strip().lower()] = result.inserted_id
            print(f"Inserted Organization: {row['ORGANIZATION NAME EN']}")
        else:
            org_ids[row["ORGANIZATION NAME EN"].strip().lower()] = existing_org["_id"]
            print(f"Organization exists: {row['ORGANIZATION NAME EN']}")
    return org_ids

# ----------------------------
# Upsert Trainers from Excel
# ----------------------------
def upsert_trainers(trainer_df):
    trainer_ids = {}
    for _, row in trainer_df.iterrows():
        trainer = {
            "first_name": {"en": row["FIRST NAME EN"], "am": row["FIRST NAME AM"]},
            "middle_name": {"en": row["MIDDLE NAME EN"], "am": row["MIDDLE NAME AM"]},
            "last_name": {"en": row["LAST NAME EN"], "am": row["LAST NAME AM"]},
            "gender": {"en": row["SEX"], "am": "ወንድ" if row["SEX"].strip().lower() == "male" else "ሴት"},
            "phone": row["MOBILE NUMBER"],
            "email": row["EMAIL"]
        }
        existing_trainer = db.trainers.find_one({
            "email": {"$regex": f"^{row['EMAIL']}$", "$options": "i"}
        })
        if not existing_trainer:
            result = db.trainers.insert_one(trainer)
            trainer_ids[row["EMAIL"].strip().lower()] = result.inserted_id
            print(f"Inserted Trainer: {row['EMAIL']}")
        else:
            trainer_ids[row["EMAIL"].strip().lower()] = existing_trainer["_id"]
            print(f"Trainer exists: {row['EMAIL']}")
    return trainer_ids

# ----------------------------
# Upsert Trainees from Excel
# ----------------------------
def upsert_trainees(trainee_df, org_ids):
    trainee_ids = {}
    for _, row in trainee_df.iterrows():
        # Lookup organization by name (case-insensitive)
        org_key = row["ORGANIZATION"].strip().lower()
        org_id = org_ids.get(org_key, None)
        
        job_detail = {
            "_id": ObjectId(),
            "organization_id": org_id,
            "responsibility": row["POSITION"],
            "description": row["DESCRIPTION"],
            "createdAt": datetime.now(timezone.utc),
            "updateAt": datetime.now(timezone.utc)
        }
        existing_trainee = db.trainees.find_one({
            "email": {"$regex": f"^{row['EMAIL']}$", "$options": "i"}
        })
        if not existing_trainee:
            trainee = {
                "first_name": {"en": row["FIRST NAME EN"], "am": row["FIRST NAME AM"]},
                "middle_name": {"en": row["MIDDLE NAME EN"], "am": row["MIDDLE NAME AM"]},
                "last_name": {"en": row["LAST NAME EN"], "am": row["LAST NAME AM"]},
                "gender": {"en": row["SEX"], "am": "ወንድ" if row["SEX"].strip().lower() == "male" else "ሴት"},
                "phone": row["MOBILE NUMBER"],
                "email": row["EMAIL"],
                "national_id": row["NATIONAL ID"],
                "job_detail": [job_detail],
                "createdAt": datetime.now(timezone.utc),
                "updatedAt": datetime.now(timezone.utc)
            }
            result = db.trainees.insert_one(trainee)
            trainee_ids[row["EMAIL"].strip().lower()] = result.inserted_id
            print(f"Inserted Trainee: {row['EMAIL']}")
        else:
            # If the trainee exists, add the job_detail if not already present.
            existing_details = existing_trainee.get("job_detail", [])
            if not any(jd["organization_id"] == org_id and jd["responsibility"].strip().lower() == row["POSITION"].strip().lower() for jd in existing_details):
                db.trainees.update_one(
                    {"_id": existing_trainee["_id"]},
                    {"$push": {"job_detail": job_detail}}
                )
            trainee_ids[row["EMAIL"].strip().lower()] = existing_trainee["_id"]
            print(f"Trainee exists: {row['EMAIL']}")
    return trainee_ids

# ----------------------------
# Upsert Training Center (with nested building, floor, room)
# ----------------------------
def upsert_training_center(center_name, building_name, floor_number, room_number):
    # Ensure room_number is always handled as a string
    room_str = str(room_number).strip()
    
    # Step 1: Ensure Training Center exists (using case-insensitive matching)
    db.trainingcenters.update_one(
        {"locationName": {"$regex": f"^{center_name}$", "$options": "i"}},
        {"$setOnInsert": {"locationName": center_name, "buildings": []}},
        upsert=True
    )
    # Step 2: Ensure Building exists within that center
    db.trainingcenters.update_one(
        {
            "locationName": {"$regex": f"^{center_name}$", "$options": "i"},
            "buildings.buildingName": {"$not": {"$regex": f"^{building_name}$", "$options": "i"}}
        },
        {"$push": {"buildings": {"_id": ObjectId(), "buildingName": building_name, "floors": []}}}
    )
    # Step 3: Ensure Floor exists in that building
    db.trainingcenters.update_one(
        {
            "locationName": {"$regex": f"^{center_name}$", "$options": "i"},
            "buildings": {
                "$elemMatch": {
                    "buildingName": {"$regex": f"^{building_name}$", "$options": "i"},
                    "floors.floorNumber": {"$ne": floor_number}
                }
            }
        },
        {"$push": {"buildings.$.floors": {"_id": ObjectId(), "floorNumber": floor_number, "rooms": []}}}
    )
    # Step 4: Check if the Room exists in that floor (using room_str for comparison)
    center_doc = db.trainingcenters.find_one({
        "locationName": {"$regex": f"^{center_name}$", "$options": "i"},
        "buildings": {
            "$elemMatch": {
                "buildingName": {"$regex": f"^{building_name}$", "$options": "i"},
                "floors": {
                    "$elemMatch": {
                        "floorNumber": floor_number,
                        "rooms.roomNumber": {"$regex": f"^{room_str}$", "$options": "i"}
                    }
                }
            }
        }
    })
    if center_doc:
        # Room exists; do not insert duplicate.
        return center_doc
    else:
        # Room not found, so insert it.
        db.trainingcenters.update_one(
            {
                "locationName": {"$regex": f"^{center_name}$", "$options": "i"},
                "buildings": {
                    "$elemMatch": {
                        "buildingName": {"$regex": f"^{building_name}$", "$options": "i"},
                        "floors.floorNumber": floor_number
                    }
                }
            },
            {
                "$push": {"buildings.$[b].floors.$[f].rooms": {
                    "_id": ObjectId(),
                    "roomNumber": room_str,
                    "capacity": 0,
                    "available": True
                }}
            },
            array_filters=[
                {"b.buildingName": {"$regex": f"^{building_name}$", "$options": "i"}},
                {"f.floorNumber": floor_number}
            ]
        )
        center_doc = db.trainingcenters.find_one(
            {"locationName": {"$regex": f"^{center_name}$", "$options": "i"}}
        )
        return center_doc



# ----------------------------
# Upsert Request: Create or update a Request document based on request_date_ec and reference_number.
# ----------------------------
def upsert_request(request_date_ec, reference_number, trainee_id, role_id, org_id, request_date_gc):
    existing_request = db.requests.find_one({
        "request_date_ec": request_date_ec,
        "reference_number": {"$regex": f"^{reference_number}$", "$options": "i"}
    })
    request_detail = {
        "trainee_id": trainee_id,
        "role_id": role_id,
        "training_type": "New",
        "enroll_status": "Enrolled"
    }
    if existing_request:
        if not any(str(d.get("trainee_id")) == str(trainee_id) for d in existing_request.get("details", [])):
            db.requests.update_one(
                {"_id": existing_request["_id"]},
                {"$push": {"details": request_detail}}
            )
        return existing_request["_id"]
    else:
        new_request = {
            "org_id": org_id,
            "request_date_ec": request_date_ec,
            "request_date_gc": request_date_gc,
            "reference_number": reference_number,
            "details": [request_detail]
        }
        result = db.requests.insert_one(new_request)
        return result.inserted_id

# ----------------------------
# Upsert Schedule: Create a new Schedule document.
# ----------------------------
def upsert_schedule(schedule_name, start_date_ec, end_date_ec, start_date_gc, end_date_gc,
                    role_id, trainer_id, room_id, training_type="New", schedule_status="Completed"):
    # Look up an existing schedule using a case-insensitive match on schedule_name.
    existing_schedule = db.schedules.find_one({
        "schedule_name": {"$regex": f"^{schedule_name}$", "$options": "i"}
    })
    
    if existing_schedule:
        return existing_schedule["_id"]
    
    schedule = {
        "schedule_name": schedule_name,
        "start_date_ec": start_date_ec,
        "end_date_ec": end_date_ec,
        "start_date_gc": start_date_gc,
        "end_date_gc": end_date_gc,
        "role_id": role_id,
        "trainer_id": [trainer_id],
        "room_id": [room_id],
        "training_type": training_type,
        "schedule_status": schedule_status
    }
    result = db.schedules.insert_one(schedule)
    return result.inserted_id

# ----------------------------
# Upsert Enrollment: Link schedule, request, and trainee.
# ----------------------------
def upsert_enrollment(schedule_id, request_id, trainee_id, status):
    enrollment = db.enrollments.find_one({"schedule_id": schedule_id})
    enrollment_detail = {
        "trainee_id": trainee_id,
        "status": status,
        "certificate_status": "Not Issued"
    }
    if enrollment:
        updated = False
        for req in enrollment.get("requests", []):
            if str(req.get("request_id")) == str(request_id):
                if not any(str(t.get("trainee_id")) == str(trainee_id) for t in req.get("trainees", [])):
                    db.enrollments.update_one(
                        {"_id": enrollment["_id"], "requests.request_id": request_id},
                        {"$push": {"requests.$.trainees": enrollment_detail}}
                    )
                    updated = True
                    break
        if not updated:
            db.enrollments.update_one(
                {"_id": enrollment["_id"]},
                {"$push": {"requests": {"request_id": request_id, "trainees": [enrollment_detail]}}}
            )
        return enrollment["_id"]
    else:
        new_enrollment = {
            "schedule_id": schedule_id,
            "approved": True,
            "requests": [{"request_id": request_id, "trainees": [enrollment_detail]}]
        }
        result = db.enrollments.insert_one(new_enrollment)
        return result.inserted_id

# ----------------------------
# Helper: Find a person (Trainee/Trainer) by full name (case-insensitive)
# ----------------------------
def find_person_by_fullname(collection, full_name):
    names = full_name.strip().split()
    if len(names) < 3:
        return None
    first, middle, last = names[0], names[1], names[2]
    return collection.find_one({
        "first_name.en": {"$regex": f"^{first}$", "$options": "i"},
        "middle_name.en": {"$regex": f"^{middle}$", "$options": "i"},
        "last_name.en": {"$regex": f"^{last}$", "$options": "i"}
    })

# ----------------------------
# Process Training Sheet Data: Upsert Training Centers, Requests, Schedules, and Enrollments.
# ----------------------------
def migrate_training_data(training_df, role_ids):
    for _, row in training_df.iterrows():
        center_name       = row["CENTER NAME"]
        building_name     = row["BUILDING NAME"]
        floor             = row["FLOOR"]
        room              = row["ROOM"]
        start_date_ec     = row["START DATE (EC)"]
        end_date_ec       = row["END DATE (EC)"]
        request_reference = row["REQUEST REFERENCE NUMBER"]
        request_date_ec   = row["REQUEST DATE"]
        trainee_full_name = row["NAME OF TRAINEE"]
        trainer_full_name = row["NAME OF TRAINER"]
        role_name         = row["ROLE"]
        status            = row["STATUS"]

        start_date_gc    = convert_to_gregorian(start_date_ec)
        end_date_gc      = convert_to_gregorian(end_date_ec)
        request_date_gc  = convert_to_gregorian(request_date_ec)

        # Upsert Training Center and retrieve its document
        center_doc = upsert_training_center(center_name, building_name, floor, room)
        room_id = None
        if center_doc:
            for b in center_doc.get("buildings", []):
                if b.get("buildingName", "").strip().lower() == building_name.strip().lower():
                    for f in b.get("floors", []):
                        if str(f.get("floorNumber")).strip() == str(floor).strip():
                            for r in f.get("rooms", []):
                                if str(r.get("roomNumber", "")).strip().lower() == str(room).strip().lower():
                                    room_id = r.get("_id")
                                    break
        if not room_id:
            print(f"Room not found for {center_name}, {building_name}, floor {floor}, room {room}")
            continue

        trainee_doc = find_person_by_fullname(db.trainees, trainee_full_name)
        trainer_doc = find_person_by_fullname(db.trainers, trainer_full_name)
        if not trainee_doc:
            print(f"Trainee not found: {trainee_full_name}")
            continue
        if not trainer_doc:
            print(f"Trainer not found: {trainer_full_name}")
            continue

        role_id = None
        for key, value in role_ids.items():
            if key.strip().lower() == role_name.strip().lower():
                role_id = value
                break
        if not role_id:
            print(f"Role not found: {role_name}")
            continue

        org_id = None
        job_details = trainee_doc.get("job_detail", [])
        if job_details:
            latest_job = max(job_details, key=lambda j: j.get("updateAt", datetime.min))
            org_id = latest_job.get("organization_id")
        if not org_id:
            print(f"No organization found for trainee: {trainee_full_name}")
            continue

        request_id = upsert_request(request_date_ec, request_reference, trainee_doc["_id"], role_id, org_id, request_date_gc)
        schedule_name = f"Auto Schedule {request_reference}"
        schedule_id = upsert_schedule(schedule_name, start_date_ec, end_date_ec, start_date_gc, end_date_gc, role_id, trainer_doc["_id"], room_id)
        enrollment_id = upsert_enrollment(schedule_id, request_id, trainee_doc["_id"], status)

        print(f"Processed training: Trainee '{trainee_full_name}' -> Request: {request_id}, Schedule: {schedule_id}, Enrollment: {enrollment_id}")

# ----------------------------
# Main Migration Function
# ----------------------------
def migrate():
    start = time()
    print("Process started...")

    XLSX_PATH = "resource/TMS_TEMPLATE_V2.xlsx"
    organizations_df = pd.read_excel(XLSX_PATH, sheet_name="ORGANIZATION")
    trainers_df      = pd.read_excel(XLSX_PATH, sheet_name="TRAINER")
    trainees_df      = pd.read_excel(XLSX_PATH, sheet_name="TRAINEE")
    training_df      = pd.read_excel(XLSX_PATH, sheet_name="TRAINING")
    lov_role_df      = pd.read_excel(XLSX_PATH, sheet_name="LOV_ROLE")
    lov_module_df    = pd.read_excel(XLSX_PATH, sheet_name="LOV_MODULE")
    
    # Replace NaN with empty strings in all DataFrames
    organizations_df = organizations_df.fillna("")
    trainers_df      = trainers_df.fillna("")
    trainees_df      = trainees_df.fillna("")
    training_df      = training_df.fillna("")
    lov_role_df      = lov_role_df.fillna("")
    lov_module_df    = lov_module_df.fillna("")
    
    # Upsert Organizations, Trainers, and Trainees
    org_ids = upsert_organizations(organizations_df)
    trainer_ids = upsert_trainers(trainers_df)
    trainee_ids = upsert_trainees(trainees_df, org_ids)

    module_ids = upsert_modules(lov_module_df)
    
    # Build role_ids mapping from LOV_ROLE sheet (keys lowercased)
    role_ids = {}
    for _, row in lov_role_df.iterrows():
        role_name = row["ROLE NAME"]  # Adjust column name if needed
        short_name = row["SHORT NAME"]
        role_doc = db.roles.find_one({"role_name.en": {"$regex": f"^{role_name}$", "$options": "i"}})
        if not role_doc:
            new_role = {
                "role_name": {
                    "en": role_name, 
                    "am": role_name,
                },
                "short_name": short_name,
                "module_ids": []
            }
            result = db.roles.insert_one(new_role)
            role_ids[role_name.strip().lower()] = result.inserted_id
            print(f"Inserted Role: {role_name}")
        else:
            role_ids[role_name.strip().lower()] = role_doc["_id"]
            print(f"Role exists: {role_name}")
    
    # Process Training Data to create/update Training Centers, Requests, Schedules, and Enrollments.
    migrate_training_data(training_df, role_ids)
    
    finish = time()
    duration = (finish - start) / 60
    print(f"Migration completed successfully in {duration} minutes.")

if __name__ == "__main__":
    migrate()
