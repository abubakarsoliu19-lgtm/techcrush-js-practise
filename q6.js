//Create an object called myProfile with at least 4 properties: name, age, country, and hobby. Then write a function displayProfile(person) that logs a sentence describing the person using their properties

const myProfile = {
    name: "Soliu Oladimeji Abuakar",
    age: 22,
    country: "Nigeria",
    hobby: "love exploring new things"
}

function displayProfile(person) {
    console.log(`My name is  ${person.name}, I am ${person.age} years of age whose nationality is ${person.country} and enjoy ${person.hobby}`)
};

displayProfile(myProfile)