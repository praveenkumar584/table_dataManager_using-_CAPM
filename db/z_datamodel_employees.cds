namespace employeeDB;
entity Employees
{
    key sID:UUID @readonly;
    employeeID:String @unique @mandatory  @assert.format:'^[A-Za-z0-9]+$';
    lastName:String @mandatory @assert.format:'^[A-Za-z ]+$';
    firstName:String @mandatory @assert.format:'^[A-Za-z ]+$';
    gender:String @assert.enum:['Male','Female','Other'];
    email:String @mandatory @assert.format:'email';
    department:String @mandatory;
    employmentType:String @assert.enum:['Full Time','Part Time','Contract'];
    maritalStatus:String @assert.enum: ['married','unmarried'];
    salary:Decimal(10,2)@assert.range:{ min:0};
    jobTitle:String;
    birthDate:Date @assert.format: 'date';
    hireDate:Date @assert.format: 'date';
    address:String;
    city:String;
    region:String;
    postalCode:String;
    country:String;
    phoneNumber:String @assert.pattern:'^[0-9]{10,14}$';
    emergencyContactName:String @mandatory;
    emergencyContactPhone:String @assert.pattern:'^[0-9]{10,14}$';
    reportsTo:String @mandatory;
}