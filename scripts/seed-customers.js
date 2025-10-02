// scripts/seed-customers.js  (COMMONJS VERSION)
const mongoose = require("mongoose");
require("dotenv").config();

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dateOfBirth: Date,
  memberNumber: { type: Number, unique: true, required: true },
  interests: { type: [String], default: [] },
});
const Customer =
  mongoose.models.customer || mongoose.model("customer", customerSchema);

const data = [
  { name: "Alice Tan",   dateOfBirth: new Date("1999-04-01"), memberNumber: 1,  interests: ["movies","gym"] },
  { name: "Brandon Lee", dateOfBirth: new Date("2001-11-12"), memberNumber: 2,  interests: ["football","gaming"] },
  { name: "Chloe Nguyen",dateOfBirth: new Date("1995-07-22"), memberNumber: 3,  interests: ["reading","travel","cooking"] },
  { name: "Daniel Park", dateOfBirth: new Date("2000-02-15"), memberNumber: 4,  interests: ["basketball","music"] },
  { name: "Evelyn Cho",  dateOfBirth: new Date("1998-09-09"), memberNumber: 5,  interests: ["yoga","podcasts","coffee"] },
  { name: "Farid Khan",  dateOfBirth: new Date("1997-03-30"), memberNumber: 6,  interests: ["cricket","photography"] },
  { name: "Grace Lim",   dateOfBirth: new Date("2002-12-05"), memberNumber: 7,  interests: ["swimming","board games"] },
  { name: "Hiro Sato",   dateOfBirth: new Date("1994-01-19"), memberNumber: 8,  interests: ["hiking","anime","cooking"] },
  { name: "Irene Rossi", dateOfBirth: new Date("1996-06-14"), memberNumber: 9,  interests: ["movies","art","museum"] },
  { name: "Jamal Carter",dateOfBirth: new Date("1993-10-28"), memberNumber: 10, interests: ["coding","chess","coffee"] },
];

(async () => {
  try {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI missing in .env");
    await mongoose.connect(process.env.MONGODB_URI);

    // Ensure unique index exists (so duplicates throw predictable errors)
    await Customer.init();

    // Optional: wipe current customers before seeding
    await Customer.deleteMany({});

    const result = await Customer.insertMany(data, { ordered: true });
    console.log("Seeded", result.length, "customers");
  } catch (e) {
    console.error("Seed failed:", e?.message || e);
  } finally {
    await mongoose.disconnect();
  }
})();
