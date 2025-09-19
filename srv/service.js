const { update } = require('@sap/cds');
const cds = require('@sap/cds');
 
module.exports = (srv) => {
        // Entitiy Name
    srv.before('CREATE', "student", (req, res) => {
        // CRUD => CREATE, READ, UPDATE, DELETE
        console.log(req.data);
 
        let reqData = req.data
 
        // reqData.fname = "Shreyas"
        // reqData.email = "shreyasawade@gmail.com"
        // reqData.lname = "Awade"
        // reqData.dob = "2001-04-21"

        //First Name Validation
        if ( !reqData.fname || reqData.fname.trim() === '' ) {
            return req.error(400, 'Fname field missing')
        }

        //Last Name Validation
        if(!reqData.lname || reqData.lname.trim() === ''){
            return req.error(400, 'Lname field missing')
        }

        //Date of Birth Validation
        if(reqData.dob && new Date(reqData.dob) > new Date()){
            return req.error(400, 'Date of Birth cannot be in future!')
        }

        //Email Validation
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(!reqData.email || !emailRegex.test(reqData.email)){
            return req.error(400, 'Invalid Email Format!')
        }

        return reqData
    })
    // Validation before UPDATE Student
  srv.before('UPDATE', 'student', (req) => {
    const data = req.data;
 
    if (data.firstName && data.firstName.trim() === '') {
      return req.error(400, 'First Name cannot be empty!');
    }
 
    if (data.lastName && data.lastName.trim() === '') {
      return req.error(400, 'Last Name cannot be empty!');
    }
 
    if (data.email) {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(data.email)) {
        return req.error(400, 'Invalid Email format!');
      }
    }
  });
 
 
  // READ
  srv.before('READ', 'student', (req) => {
    console.log('Incoming Query:\n', req.query);
  });


  srv.on('readFunc', readFunc)
  srv.on('updateStudent',updateStudent)
  srv.on('deletestudent',deletestudent)
 
};

const readFunc = async (req) => {
  const data = req.data
  const {student} = cds.entities;
  const where = {};
  if (data.fname) where.fname = data.fname;
  if (data.lname) where.lname = data.lname;
  const query = await SELECT.from(student).where(where);
  return query
}

const updateStudent = async(req) => {
  const data = req.data
  const{student} = cds.entities;
  const {ID, fname, lname, email, dob} = data
  const query = await UPDATE(student).set({fname, lname, email, dob}).where({ID});
  return query;
}

const deletestudent = async(req) => {
  const {ID} = req.data
  const{student} = cds.entities;
  const query = await DELETE.from(student).where({ID})
  return query;
}


 
