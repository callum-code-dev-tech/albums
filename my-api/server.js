import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

app.use("/image", express.static("image"));
const seals = [
  {
    id: 1,
    title: "sun bathing",
    url: "/image/seal1.avif",
    alt: "lying in the sun rays",
  },
  {
    id: 2,
    title: "snowy seal",
    url: "/image/seal2.avif",
    alt: "seal in the snow",
  },
  {
    id: 3,
    title: "swimming",
    url: "/image/seal3.avif",
    alt: "seal in the ocean",
  },
  {
    id: 4,
    title: "happy",
    url: "/image/seal4.avif",
    alt: "smilling seal",
  },
  {
    id: 5,
    title: "shock",
    url: "/image/seal5.avif",
    alt: "shocked seal",
  },
  {
    id: 6,
    title: "nosey",
    url: "/image/seal6.avif",
    alt: "nosey seal",
  },
  {
    id: 7,
    title: "high five",
    url: "/image/seal7.avif",
    alt: "waiting for a high five",
  },
  {
    id: 8,
    title: "sandy",
    url: "/image/seal8.avif",
    alt: "lying in the sand",
  },
  {
    id: 9,
    title: "duo",
    url: "/image/seal9.avif",
    alt: "two seals posing",
  },
];

app.get("/api/seals", (req, res) => {
  res.json(seals);
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});

//http://localhost:3000/api/seals.
