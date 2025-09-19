entity student {
        key ID : UUID;
            fname : String(100);
                lname: String(100);
                    email: String(100);
                        dob:String;
                            teacher: Composition of many teacher on teacher.student = $self;
                            }

//cds watch --> Execute Command
//cds build --> Build Project
//cds deploy --> deploy project
entity teacher {
    key ID : UUID;
    fname : String(100);
    lname: String(100);
    email: String(100);
    dob:String;
    student:Association to student;
}

entity admin{
    key ID : UUID;
    fname : String(100);
    lname : String(100);
    dob: Date;
    department: String(100);
}

entity hod{
    key ID: UUID;
    fname : String(100);
    lname : String(100);
    doj: Date;
    admin: Association to admin
}
