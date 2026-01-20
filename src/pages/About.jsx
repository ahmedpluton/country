import React from "react";
import cd from "../api/countryapi.json";

const About = () => {
  return (
    <>
      <div className="w-5/6 m-auto">
        <h1 className="font-black text-5xl items-center flex justify-center mt-5">
          About our world
        </h1>
        <div className="flex row flex-wrap gap-5">
          {cd.map((cd, key) => {
            return (
              <div key={key} className="">
                <div className=" gap-5 mt-10 w-65 bg-zinc-800 rounded-xl h-45 py-10 px-4">
                  <h1>{cd.country}</h1>
                  <p>
                    <span>Population:</span>
                    {cd.population}{" "}
                  </p>
                  <p>
                    <span>capital:</span>
                    {cd.capital}
                  </p>
               
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default About;
