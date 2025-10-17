import React, { useState } from "react";
import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import { fadeIn, textVariant } from "../../utils/motion";
import { projects } from "../../Data/constant";
import { styles } from "../Contact/styles";
const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.5, 0.75)}
      className=" rounded-lg "
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-gray-900 p-5 rounded-2xl sm:w-[360px] w-full "
      >
        <div className="relative w-full h-[230px] ">
          <img
            src={image}
            alt="project_image"
            className="w-full h-full object-cover rounded-2xl"
          />

          <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className="black-gradient bg-white opacity-70 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="black" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-up-right-icon lucide-move-up-right"><path d="M13 5H19V11"/><path d="M19 5L5 19"/></svg>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Projects = ({ id }) => {
  const [selectedCategory, setSelectedCategory] = useState("frontend"); // Default category
  const [showDropdown, setShowDropdown] = useState(false);

  // Data for each category
  const categoryData = {
    frontend: ["React", "Vue", "Angular"],
    backend: ["Node.js", "Django", "Flask"],
    fullstack: ["MERN", "MEAN", "LAMP"],
  };

  return (
    <section className="min-h-fit w-[100vw] text-white mb-16 md:mb-16">
      <div className={styles.heroHeadText}>
        MY PROJECTS
      </div>
      {/* parent container */}
      <div className=" min-h-[80vh] w-[90vw] mx-auto p-[3vw] flex flex-col gap-4">
        {/* Filter dropdown */}
        {/* <div className="relative">
          <p
            className="cursor-pointer"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            {selectedCategory}
          </p>
          {showDropdown && (
            <div className="absolute mt-2 bg-gray-800 text-white border border-white rounded shadow-lg">
              {Object.keys(categoryData).map((category) => (
                <p
                  key={category}
                  className="p-2 hover:bg-gray-700 cursor-pointer"
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowDropdown(false);
                  }}
                >
                  {category}
                </p>
              ))}
            </div>
          )}
        </div> */}

        {/* card container */}
        {selectedCategory == "frontend" ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-[84vw] min-h-[60vh]">
              {projects.map((project, index) => (
                <ProjectCard
                  key={`project-${index}`}
                  index={index}
                  {...project}
                />
              ))}
            </div>

          </>
        ) : null}
        {selectedCategory == "backend" ? (
          <>
            <div className="border border-white flex items-center justify-around w-[84vw] h-[60vh] ">
              <div className="border border-white">b</div>
              <div className="border border-white">b</div>
              <div className="border border-white">b</div>
            </div>
          </>
        ) : null}
        {selectedCategory == "fullstack" ? (
          <>
            <div className="border border-white flex items-center justify-around w-[84vw] h-[60vh] ">
              <div className="border border-white">w</div>
              <div className="border border-white">w</div>
              <div className="border border-white">w</div>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
};

export default Projects;
