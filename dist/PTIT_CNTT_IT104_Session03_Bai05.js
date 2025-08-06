"use strict";
let firstName = "john";
let lastName = "doe";
firstName = firstName[0].toUpperCase() + firstName.slice(1);
lastName = lastName[0].toUpperCase() + lastName.slice(1);
let fullName = `${firstName} ${lastName}`;
console.log(fullName);
