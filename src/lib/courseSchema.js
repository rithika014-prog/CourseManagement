import {z} from "zod";

const clean=(text)=> text.replace(/[<>]/g,"");

const courseSchema=z.object ({
courseName:z
.string()
.min(4,"must be 4 characters")
.max(50,"maximum 50 characters")
.trim()
.regex(/^[A-Za-z0-9 &.-]+$/,"Only letters, numbers and basic symbols are allowed")
.transform(clean),

courseCode:z
.string()
.min(3,"Minimum 3 characters")
.max(10,"Maximum 10 characters")
.trim()
.regex(/^[A-Za-z0-9]+$/,"Only letters and numbers are allowed")
.transform(clean),

credits:z.coerce
.number({message:"Credits must be a number"})
.int("Credits must be a whole number")
.min(1,"Minimum credit is 1")
.max(6,"Maximum credit is 6"),

department:z.enum(["CSE","IT","ECE","MECH"],{
    message:"Select a department",
}),

})
export default courseSchema;