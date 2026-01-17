/****************************************************
 *  IMPORTS & CONFIGURATION
 ****************************************************/
const mongoose = require("mongoose");
require("dotenv").config();

/****************************************************
 *  CONNECT TO MONGODB ATLAS
 ****************************************************/
mongoose.connect(process.env.MONGO_URI);

// Connection confirmation
mongoose.connection.once("open", () => {
  console.log("✅ Connected to MongoDB Atlas");
});

/****************************************************
 *  PERSON SCHEMA & MODEL
 ****************************************************/
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // name is required
  },
  age: Number,
  favoriteFoods: [String],
});

const Person = mongoose.model("Person", personSchema);

/****************************************************
 *  MAIN ASYNC FUNCTION
 ****************************************************/
async function main() {
  try {
    /****************************************************
     *  CREATE AND SAVE ONE PERSON
     ****************************************************/
    const person = new Person({
      name: "John Doe",
      age: 25,
      favoriteFoods: ["pizza", "pasta"],
    });

    const savedPerson = await person.save();
    console.log("✅ Person saved:", savedPerson);

    /****************************************************
     *  CREATE MANY PEOPLE
     ****************************************************/
    const arrayOfPeople = [
      { name: "Mary", age: 30, favoriteFoods: ["burritos"] },
      { name: "James", age: 22, favoriteFoods: ["burger", "fries"] },
      { name: "Anna", age: 28, favoriteFoods: ["salad"] },
    ];

    const createdPeople = await Person.create(arrayOfPeople);
    console.log("✅ Multiple people created:", createdPeople);

    /****************************************************
     *  FIND PEOPLE BY NAME
     ****************************************************/
    const maryPeople = await Person.find({ name: "Mary" });
    console.log("🔍 Found people named Mary:", maryPeople);

    /****************************************************
     *  FIND ONE PERSON BY FAVORITE FOOD
     ****************************************************/
    const food = "burritos";
    const burritoLover = await Person.findOne({ favoriteFoods: food });
    console.log("🍔 Found one person who likes burritos:", burritoLover);

    /****************************************************
     *  FIND PERSON BY ID
     ****************************************************/
    const personId = savedPerson._id;

    const foundPerson = await Person.findById(personId);
    console.log("🆔 Found person by ID:", foundPerson);

    /****************************************************
     *  FIND → EDIT → SAVE
     ****************************************************/
    const personToUpdate = await Person.findById(personId);
    if (personToUpdate) {
      personToUpdate.favoriteFoods.push("hamburger");
      const updatedPerson = await personToUpdate.save();
      console.log("🍔 Updated favoriteFoods:", updatedPerson);
    }

    /****************************************************
     *  FIND ONE AND UPDATE
     ****************************************************/
    const personName = "John Doe";

    const updatedAge = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true }
    );
    console.log("🔄 Updated age:", updatedAge);

    /****************************************************
     *  DELETE ONE PERSON BY ID
     ****************************************************/
    const removedPerson = await Person.findByIdAndDelete(personId);
    console.log("🗑️ Person removed:", removedPerson);

    /****************************************************
     *  DELETE MANY PEOPLE
     ****************************************************/
    const deleteResult = await Person.deleteMany({ name: "Mary" });
    console.log("🗑️ Deleted all Mary records:", deleteResult);

    /****************************************************
     *  CHAIN SEARCH QUERY HELPERS
     ****************************************************/
    const chainedResult = await Person.find({ favoriteFoods: "burritos" })
      .sort({ name: 1 }) // sort by name
      .limit(2) // limit to 2 results
      .select("-age"); // hide age
    console.log("🔗 Chained query result:", chainedResult);
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

main();
