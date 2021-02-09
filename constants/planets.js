import mars from "@/assets/images/mars.png";
import pluton from "@/assets/images/pluton.png";
import earth from "@/assets/images/earth.png";
import venera from "@/assets/images/venera.png";
import neptun from "@/assets/images/neptun.png";

export const PLANETS = [
  {
    investAmount: 10,
    shadow: "shadow-warning",
    img: mars,
    title: "SOLARIS",
    roi: 1.5,
    btnClass: "btn-warning",
    planetClass: "left",
    mtrPercent: 1,
    minInvest: 10,
    maxInvest: 25000,
    entry: 2000,
  },
  {
    investAmount: 50000,
    shadow: "shadow-primary",
    img: venera,
    title: "Caprica",
    roi: 2,
    btnClass: "btn-primary",
    planetClass: "ovaled",
    minInvest: 50000,
    maxInvest: 250000,
    entry: 3000,
  },
  {
    investAmount: 500000,
    shadow: "shadow-slate",
    img: neptun,
    title: "GALLIFREY",
    roi: 2.5,
    btnClass: "btn-slate",
    planetClass: "ovaled",
    minInvest: 500000,
    maxInvest: 1000000,
    entry: 5000,
  },
  {
    investAmount: 1500000,
    shadow: "shadow-danger",
    img: pluton,
    title: "KRYPTON",
    roi: 3,
    btnClass: "btn-danger",
    planetClass: "",
    minInvest: 1500000,
    maxInvest: 3000000,
    entry: 10000,
  },
  {
    investAmount: 5000000,
    shadow: "shadow-info",
    img: earth,
    title: "TERRA PRIME",
    roi: 4,
    btnClass: "btn-info",
    planetClass: "ovaled",
    minInvest: 5000000,
    maxInvest: null,
    entry: 25000,
  },
];
