using { employeeDB as eDB } from '../db/z_datamodel_employees';


type EmployeeInput : 
    {
        employeeID: String;
        lastName: String;
        firstName: String;
        gender: String;
        email: String;
        department: String;
        employmentType: String;
        maritalStatus: String;
        salary: Decimal(10,2);
        jobTitle: String;
        birthDate: DateTime;
        hireDate: DateTime;
        address: String;
        city: String;
        region: String;
        postalCode: String;
        country: String;
        phoneNumber: String;
        emergencyContactName: String;
        emergencyContactPhone: String;
        reportsTo: String;
    }


service z_service_employees
{
    entity Employees as projection on eDB.Employees;
    action addEmployee(employee:EmployeeInput) returns String;

}
 