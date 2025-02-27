import pandas as pd
from pymongo import MongoClient
from datetime import datetime, timezone
from bson import ObjectId
from ethiopian_date import EthiopianDateConverter

client = MongoClient("mongodb://localhost:27017/")
db = client["tmsmongodb"]

XLSX_PATH = "/home/sisay/Documents/ifmis/TMS_TEMPLATE_V2.xlsx"
organizations_df = pd.read_excel(XLSX_PATH, sheet_name="ORGANIZATION")
trainers_df = pd.read_excel(XLSX_PATH, sheet_name="TRAINER")
trainees_df = pd.read_excel(XLSX_PATH, sheet_name="TRAINEE")
training_df = pd.read_excel(XLSX_PATH, sheet_name="TRAINING")

organizations_df = organizations_df.fillna("")
trainers_df = trainers_df.fillna("")
trainees_df = trainees_df.fillna("")
training_df = training_df.fillna("")

org_ids = {}
for _, row in organizations_df.iterrows():
    org = {
        "org_name_eng": row["ORGANIZATION NAME EN"], 
        "short_name_en": row["SHORT NAME EN"], 
        "org_name_am": row["ORGANIZATION NAME AM"], 
        "short_name_am": row["SHORT NAME AM"], 
        "location": row["ADDRESS"],
        "segment": row["SEGMENT"], 
        "focal_person": {
            "fullname": row["FOCAL PERSON"], 
            "phone": row["PHONE NUMBER"], 
        },
        
    }
    existing_org = db.organizations.find_one(
        {"org_name_eng": {"$regex": f"^{org['org_name_eng']}$", "$options": "i"}}
    )
    if not existing_org:
        result = db.organizations.insert_one(org)
        org_ids[row["ORGANIZATION NAME EN"]] = result.inserted_id
    else:
        org_ids[row["ORGANIZATION NAME EN"]] = existing_org["_id"]


trainer_ids = {}
for _, row in trainers_df.iterrows():
    trainer = {
        "first_name": {
            "am": row["FIRST NAME AM"], "en": row["FIRST NAME EN"],
        },
        "middle_name": {
            "am": row["MIDDLE NAME AM"], "en": row["MIDDLE NAME EN"],
        },
        "last_name": {
            "am": row["LAST NAME AM"], "en": row["LAST NAME EN"],
        },
        "gender": {
            "am": "M" if row["SEX"] == "Male" else "F", "en": row["SEX"],
        },
        "phone": row["MOBILE NUMBER"],
        "email": row["EMAIL"],            

    }

    existing_trainer = db.trainers.find_one(
        {"email": {"$regex": f"^{row['EMAIL']}$", "$options": "i"}}
    )
    if not existing_trainer:
        result = db.trainers.insert_one(trainer)
        trainer_ids[row["EMAIL"]] = result.inserted_id
    else:
        trainer_ids[row["EMAIL"]] = existing_trainer["_id"]


trainee_ids = {}
for _, row in trainees_df.iterrows():
        
    org_id = org_ids[row["ORGANIZATION"]]
    job_detail = {
            "_id": ObjectId(),
            "organization_id": org_id,
            "responsibility": row["POSITION"],
            "description": row["DESCRIPTION"],
            "createdAt": datetime.now(timezone.utc),
            "updateAt": datetime.now(timezone.utc),
        }
    
    existing_trainee = db.trainees.find_one({"email": row["EMAIL"]})
    

    if not existing_trainee:
        trainee = {
            "first_name": {
                "am": row["FIRST NAME AM"], "en": row["FIRST NAME EN"],
            },
            "middle_name": {
                "am": row["MIDDLE NAME AM"], "en": row["MIDDLE NAME EN"],
            },
            "last_name": {
                "am": row["LAST NAME AM"], "en": row["LAST NAME EN"],
            },
            "gender": {
                "am": "M" if row["SEX"] == "Male" else "F", "en": row["SEX"],
            },
            "phone": row["MOBILE NUMBER"],
            "email": row["EMAIL"], 
            "national_id": row["NATIONAL ID"],     

            "job_detail": [job_detail],
            "createdAt": datetime.now(timezone.utc),
            "updatedAt": datetime.now(timezone.utc),

        }

        result = db.trainees.insert_one(trainee)
        trainee_ids[row["EMAIL"]] = result.inserted_id

    else:
        # trainee_ids[row["EMAIL"]] = existing_trainee["_id"]
        # print(existing_trainee["job_detail"] )
        # existing_job = next((job for job in existing_trainee["job_detail"] 
        #                      if job["organization_id"] == org_id and
        #                         job["responsibility"] == row["POSITION"]),
        #                         None)

        # if not existing_job:
        #     db.trainees.update_one(
        #         {"email": row["EMAIL"]},
        #         {"$push": {"job_detail": job_detail}}
        #     )

        existing_job_details = existing_trainee.get("job_detail", [])  # Safe retrieval of job detail (if not exist, asume it is empty and assign empty list)
        if not any(jd["organization_id"] == org_id and 
                   jd["responsibility"].casefold() == row["POSITION"].casefold()
                   for jd in existing_job_details):
            db.trainees.update_one(
                {"_id": existing_trainee["_id"]},
                {"$push": {"job_detail": job_detail}}
            )


training_ids = {}
for _, row in training_df.iterrows():

    existing_center = db.trainingcenters.find_one({"locationName": row["CENTER NAME"]})
    if existing_center:
        print("Training center founds:", existing_center["locationName"])

        # center_id = existing_center["_id"]
        buildings = existing_center.get("buildings", [])
        existing_building = next((bld for bld in buildings if bld.get("buildingName").casefold() == row["BUILDING NAME"].casefold()), None)
        if existing_building:
            print("Building founds:", existing_building["buildingName"])

            floors = existing_building.get("floors", [])
            existing_floor = next((flr for flr in floors if str(flr.get("floorNumber")) == str(row["FLOOR"])), None)
            if existing_floor:
                print("Floor founds:", existing_floor["floorNumber"])

                rooms = existing_floor.get("rooms", [])
                existing_room = next((rm for rm in rooms if str(rm.get("roomNumber")) == str(row["ROOM"])), None)
                if existing_room:
                    print("Room found:", existing_room)

                else:
                    new_room = {
                        "_id": ObjectId(),
                        "available": True,
                        "capacity": 0,
                        "roomNumber": row["ROOM"],
                    }

                    # db.trainingcenters.update_one(
                    #     {
                    #         "locationName": existing_center["locationName"],
                    #         "buildings.buildingName": existing_building["buildingName"],
                    #         "buildings.floors.floorNumber": existing_floor["floorNumber"],

                    #     },
                        
                    #     {"$push": {"buildings.$.floors.$.rooms": new_room}}
                    # )

    training_center = {
        "center"
    }    

def upsert_room(center_name, building_name, floor_number, room_number):
    # Step 1: Ensure Training Center Exists (Insert it if not found)
    result = db.trainingcenters.update_one(
        {"locationName": {"$regex": f"^{center_name}$", "$options": "i"}},  
        {"$set": {"locationName": center_name}, "$setOnInsert": {"buildings": []}},
        upsert=True
    )

    # Step 2: Ensure Building Exists (Case-Insensitive)
    db.trainingcenters.update_one(
        {
            "locationName": {"$regex": f"^{center_name}$", "$options": "i"},
            "buildings.buildingName": {"$not": {"$regex": f"^{building_name}$", "$options": "i"}}  # Ensure unique
        },
        {"$push": {"buildings": {"_id": ObjectId(), "buildingName": building_name, "floors": []}}}
    )

    # Step 3: Ensure Floor Exists in the Correct Building (Case-Insensitive)
    db.trainingcenters.update_one(
        {
            "locationName": {"$regex": f"^{center_name}$", "$options": "i"},
            "buildings": {
                "$elemMatch": {
                    "buildingName": {"$regex": f"^{building_name}$", "$options": "i"},
                    "floors.floorNumber": {"$ne": floor_number}  # Floor numbers are usually numeric
                }
            }
        },
        {"$push": {"buildings.$.floors": {"_id": ObjectId(), "floorNumber": floor_number, "rooms": []}}}
    )

    # Step 4: Ensure Room Exists Only in the Selected Floor and Building (Case-Insensitive)
    db.trainingcenters.update_one(
        {
            "locationName": {"$regex": f"^{center_name}$", "$options": "i"},
            "buildings": {
                "$elemMatch": {
                    "buildingName": {"$regex": f"^{building_name}$", "$options": "i"},
                    "floors": {
                        "$elemMatch": {
                            "floorNumber": floor_number,
                            "rooms.roomNumber": {"$not": {"$regex": f"^{room_number}$", "$options": "i"}}  # Case-insensitive check
                        }
                    }
                }
            }
        },
        {
            "$push": {"buildings.$[b].floors.$[f].rooms": {
                "_id": ObjectId(),
                "roomNumber": room_number,
                "capacity": 0,
                "available": True,
            }}
        },
        array_filters=[
            {"b.buildingName": {"$regex": f"^{building_name}$", "$options": "i"}},
            {"f.floorNumber": floor_number}
        ]
    )


def get_latest_org_id(full_name):
    # Split the full name and normalize case
    name_parts = full_name.strip().lower().split()
    
    # Ensure at least three parts exist (first, middle, last)
    if len(name_parts) < 3:
        print("Full name must contain first, middle, and last name.")
        return None

    first_name, middle_name, last_name = name_parts

    # Find the matching document
    document = db.trainees.find_one({
        "first_name.en": {"$regex": f"^{first_name}$", "$options": "i"},
        "middle_name.en": {"$regex": f"^{middle_name}$", "$options": "i"},
        "last_name.en": {"$regex": f"^{last_name}$", "$options": "i"},
    })

    if not document:
        print("Trainee not found.")
        return None

    # Get the latest job_detail based on updatedAt
    job_details = document.get("job_detail", [])
    if not job_details:
        print("No job details found.")
        return None

     # Function to safely extract datetime
    def extract_datetime(job):
        update_at = job.get("updateAt")
        if isinstance(update_at, dict) and "$date" in update_at:
            try:
                return datetime.fromisoformat(update_at["$date"].rstrip("Z"))  # Handle ISO format
            except ValueError:
                return datetime.min  # If format is incorrect, return minimum datetime
        return datetime.min  # If updateAt is missing, return minimum datetime

    latest_job = max(job_details, key=extract_datetime)

    return str(latest_job["organization_id"])

full_name = "aaa bbb ccc"
latest_org_id = get_latest_org_id(full_name)
print("Latest Organization ID:", latest_org_id)



# def upsert_request(org_ids, request_date, reference_number, trainee_name, role):
#     org_id = search from trainee_name
#     request_date_gc

#     result = db.requests.update_one(
#     {
#         "org_id": org_id,  
#         "reference_number": {"$regex": f"^{reference_number}$", "$options": "i"},  
#         "request_date_ec": request_date,
#     },  
#     {"$set": {
#         "org_id": org_id,
#         "reference_number": reference_number,
#         "request_date_ec": request_date,
#         "request_date_gc": request_date_gc
#         }, 
#         "$setOnInsert": {"details": []}},
#     upsert=True
# )




# upsert_request("center H", "building 2", "2", "room 002")