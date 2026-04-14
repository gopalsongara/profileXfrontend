import React from "react";
import { useInterview } from "../hooks/interview";
import { useState, useRef } from "react";

import { data, useNavigate } from "react-router";
import  ("https://fonts.googleapis.com/css2?family=Roboto&display=swap");




const Home = () => {

  const { loading, genrateReport, reports } = useInterview()

  const [jobdescription, setJobdescription] = useState("")
  const [selfdescription, setSelfdescription] = useState("")
  const resumeinputRef = useRef()


  const navigate = useNavigate()


  const handleSubmit = async (e) => {
    e.preventDefault()

    const resumeFile = resumeinputRef.current.files[0]

    console.log("this the resume file ", resumeFile)

    const report = await genrateReport({ resume: resumeFile, jobdescription, selfdescription })


    navigate(`/interview/${report._id}`)


    console.log("Report generated:", report)
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400">
        Generating your interview report...
      </div>
    )
  }


  return (
    <main className="min-h-screen bg-[#0f172a] text-gray-200 flex flex-col items-center px-6 py-8">

      {/* HEADER */}
      <div className="text-center max-w-3xl mb-8">
        <h1 className="text-3xl md:text-4xl font-semibold">
          Create Your Custom{" "}
          <span className="text-indigo-400">Interview Plan</span>
        </h1>
        <p className="text-gray-400 mt-3 text-sm">
          Let AI analyze your job role and profile to generate a personalized interview strategy.
        </p>
      </div>

      {/* MAIN CARD */}
      <div className="w-full max-w-6xl bg-[#1e293b] border border-[#334155] rounded-2xl shadow-xl grid grid-cols-1 md:grid-cols-2 gap-6 p-6 min-h-[520px]">

        {/* LEFT */}
        <div className="bg-[#020617]/40 border border-[#334155] rounded-xl p-5 flex flex-col">
          <div className="flex justify-between mb-3">
            <h2 className="text-sm text-gray-300">Target Job Description</h2>
            <span className="text-xs px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded">
              REQUIRED
            </span>
          </div>

          <textarea
            value={jobdescription}
            onChange={(e) => setJobdescription(e.target.value)}
            placeholder="Paste job description here..."
            className="flex-1 min-h-[300px] bg-[#020617]/60 border border-[#334155] rounded-lg p-4 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-indigo-400 placeholder-gray-500 font-sans"
          />

          <p className="text-xs text-gray-500 mt-2 text-right">
            {jobdescription.length} / 5000 characters
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-5">

          {/* Upload */}
          <div className="bg-[#020617]/40 border border-[#334155] rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <h3 className="text-sm text-gray-300">Upload Resume</h3>
              <span className="text-xs px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded">
                BEST RESULTS
              </span>
            </div>

            <label className="flex flex-col items-center justify-center border border-dashed border-[#334155] rounded-lg h-28 cursor-pointer hover:border-indigo-400 transition text-sm text-gray-400">
              Click or drag & drop
              <span className="text-xs text-gray-500 mt-1">
                PDF (Max 3MB)
              </span>
              <input ref={resumeinputRef} type="file" className="hidden" />
            </label>
          </div>

          {/* OR */}
          <div className="text-center text-xs text-gray-500">OR</div>

          {/* Self Description (🔥 FIXED BIG SIZE) */}
          <div className="bg-[#020617]/40 border border-[#334155] rounded-xl p-5 flex flex-col flex-1">
            <h3 className="text-sm mb-3 text-gray-300">
              Self Description
            </h3>

            <textarea
              value={selfdescription}
              onChange={(e) => setSelfdescription(e.target.value)}
              placeholder="Describe your skills, experience, and strengths..."
              className="flex-1 min-h-[220px] bg-[#020617]/60 border border-[#334155] rounded-lg p-4 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-indigo-400 placeholder-gray-500 "
            />
          </div>

          {/* Info */}
          <div className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs p-3 rounded">
            Either a Resume or Self Description is required
          </div>
        </div>
      </div>

      {/* CTA BUTTON */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-6 w-full max-w-3xl py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition hover:scale-105 text-sm font-medium"
      >
        Generate My Interview Strategy
      </button>


  
      {reports.length > 0 && (
        <div className="w-full max-w-6xl mt-10">
          <h2 className="text-lg font-semibold mb-4">My Previous Interview Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((report) => (
              <div key={report._id} className="bg-[#020617]/40 border border-[#334155] rounded-lg p-4 cursor-pointer hover:bg-[#020617]/60 transition" onClick={() => navigate(`/interview/${report._id}`)}>
                <h3 className="text-sm font-medium text-gray-300 mb-2">
                  {report.jobdescription.length > 60 ? report.jobdescription.substring(0, 60) + "..." : report.jobdescription}
                </h3>
                <p className="text-xs text-gray-500">
                  Generated on {new Date(report.createdAt).toLocaleDateString()}
                </p>
                <p className="text-x font-bold text-indigo-400 mt-2">
                  match score: {report.matchscore}%
                </p>
              </div>
            ))}
          </div>
        </div>
      )}










      {/* FOOTER */}
      <div className="flex justify-between w-full max-w-6xl text-xs text-gray-500 mt-10">
        <span>© 2026 Interview AI</span>
        <div className="flex gap-4">
          <span>Privacy Policy</span>
          <span>Terms</span>
          <span>Support</span>
        </div>
      </div>

    </main>
  );
}

export default Home;