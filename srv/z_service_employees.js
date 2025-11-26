const cds = require('@sap/cds');
module.exports = cds.service.impl(async function () {
    const { Employees } = this.entities;
    this.on("addEmployee", async (req) => {
        if (!req.data || !req.data.employee) {
            return req.error(400, "Invalid JSON. Expected { employee: { ... } } format");
        }
        const data = req.data.employee;
        data.sID = cds.utils.uuid();
        const convertDate = (d) => {
            if(!d)
            {
                return null;
            }
            if(/^\d{4}-\d{2}-\d{2}$/.test(d))
            {
                return `${d}T00:00:00Z`;
            }
            return d;
        };
        data.birthDate = convertDate(data.birthDate);
        data.hireDate = convertDate(data.hireDate);
 
        if (!data.employeeID) return req.error(400, "employeeID is required");
        if (!data.firstName) return req.error(400, "firstName is required");
        if (!data.lastName) return req.error(400, "lastName is required");
        if (!data.email) return req.error(400, "email is required");
 
        if (!/^[A-Za-z0-9]+$/.test(data.employeeID))
        {
            return req.error(400, "employeeID must be alphanumeric");
        }
 
        if (!/^[A-Za-z ]+$/.test(data.firstName))
        {
            return req.error(400, "firstName must contain only alphabets");
        }
        if (!/^[A-Za-z ]+$/.test(data.lastName))
        {
            return req.error(400, "lastName must contain only alphabets");
        }
 
        if (data.phoneNumber && !/^[0-9]{10,14}$/.test(data.phoneNumber))
        {
            return req.error(400, "phoneNumber must contain 10–14 digits");
        }
 
        const validGender = ["Male", "Female", "Other"];
        if (data.gender && !validGender.includes(data.gender))
        {
            return req.error(400, "Invalid gender");
        }
 
        const validType = ["Full Time", "Part Time", "Contract"];
        if (data.employmentType && !validType.includes(data.employmentType))
        {
            return req.error(400, "Invalid employmentType");
        }
 
        const validMarital = ["married", "unmarried"];
        if (data.maritalStatus && !validMarital.includes(data.maritalStatus))
        {
            return req.error(400, "Invalid maritalStatus");
        }
        const existing = await SELECT.one.from(Employees).where({ employeeID: data.employeeID });
        if (existing)
        {
            return req.error(400, `Employee with employeeID '${data.employeeID}' already exists`);
        }
 
        try
        {
            //console.log("DATA BEFORE INSERT:", JSON.stringify(data, null, 2));
            await INSERT.into(Employees).entries(data);
            return `Employee with ID ${data.employeeID} inserted successfully.`;
            //console.log("DATA After Insert:",inserted);
        }
        catch (err)
        {
            return req.error(500, err.message);
        }
    });
 
});
 
 