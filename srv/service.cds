using student as db from '../db/model';
using teacher as tdb from '../db/model';
using admin as adb from '../db/model';
using hod as hdb from '../db/model';
service reg{
    entity student as projection on db;
    entity teacher as projection on tdb;
    entity admin as projection on adb;
    entity hod as projection on hdb;

    action readFunc(
        fname : String,
        lname: String
    ) returns student;

    action updateStudent(
        ID    : UUID,
        fname : String,
        lname: String,
        email: String,
        dob:String
    )returns student;

    action deletestudent(
        ID : UUID,
        fname : String,
        lname: String,
        email: String,
        dob:String
    )returns student;
}
