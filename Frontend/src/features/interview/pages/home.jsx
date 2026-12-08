import React from "react";
import "../styles/home.scss";

const Home = () => {
  return (
    <main className= "home">
          <div className="left">
            <label htmlFor="jobDescription">Job Description</label>
            <textarea name = "jobDescription" id="jobDescription" placeholder="Enter your job description here..." ></textarea>
          </div>
          <div className="right">
            <div className="input-group">
              <label htmlFor="Resume">UploadResume</label>
              <input type="file" name="Resume" id="Resume" accept=".pdf, .doc, .docx"/>
            </div>
            <div className="input-group">
              <label htmlFor="selfDescription">Self Description</label>
              <textarea name = "selfDescription" id="selfDescription" placeholder="Describe yourself in a few sentences..." ></textarea>
            </div>
            <div className="input-group">
            </div>
          </div>
    </main>
  )
}

export default Home;