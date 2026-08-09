import React, { useState,useEffect } from "react";
import { useInterview } from "../hooks/interview";
import { useParams } from "react-router";
import { Brain } from 'lucide-react';

import { useNavigate } from "react-router";
import { deleteReport } from "../services/interview.api";





const panelItems = [
  { key: "technical", label: "Technical questions", icon: "💻" },
  { key: "behavioral", label: "Behavioral questions", icon: "🧠" },
  { key: "roadmap", label: "Road Map", icon: "📅" },
];

const severityStyles = {
  low: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  medium: "bg-amber-500/10 text-amber-300 border-amber-500/20",
  high: "bg-red-500/10 text-red-300 border-red-500/20",
};

const Interview = () => {
  const [selectedSection, setSelectedSection] = useState("technical");
  const { report ,loading,fetchReport,generateResumePdf,deletedInterviewReport } = useInterview();
  const [openQuestion, setOpenQuestion] = useState(null);
 

  
  const {interviewId} = useParams()

  const navigate = useNavigate()


  console.log(report)


  useEffect(() => {
    if(interviewId){
      
      

      fetchReport(interviewId)

           

   

    }


  
  
  }, [interviewId])


  const handleDeleteReport = () => {
    deletedInterviewReport(interviewId)

   
    navigate("/")
  }

 

  


    
  
  if (loading || !report) {
  return (
    <div className="h-screen flex items-center justify-center bg-[#0f172a]">
      <div className="flex flex-col items-center">

        {/* Loader */}
        <div className="relative flex items-center justify-center">

          {/* Rotating Circle */}
          <div className="w-24 h-24 border-4 border-slate-700 border-t-indigo-500 border-r-cyan-400 rounded-full animate-spin"></div>

          {/* Brain Fixed */}
          <div className="absolute">
            <span className="text-4xl">🧠</span>
          </div>

        </div>

        <h2 className="mt-8 text-2xl font-semibold text-white">
          Generating Resume PDF
        </h2>

        <p className="mt-2 text-gray-400">
          AI is building your professional resume...
        </p>

      </div>
    </div>
  );
}





      
   

   

  const selectedQuestions =
    selectedSection === "technical"
      ? report.technicalQuestions
      : report.behavioralQuestions;

  const sectionTitle =
    selectedSection === "technical"
      ? "Technical Questions"
      : selectedSection === "behavioral"
      ? "Behavioral Questions"
      : "Preparation Plan";



  return (
    <main className="min-h-screen bg-[#0f172a] px-4 py-6 text-gray-100">
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="rounded-3xl border border-[#334155] bg-[#112240]/80 p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-300/80">Interview report</p>
              <h1 className="text-2xl font-semibold text-white md:text-3xl">{report.title}</h1>
              <p className="max-w-2xl text-sm text-gray-400">
                Review your performance gaps, answer strategy, and preparation plan for the upcoming frontend interview.
              </p>
            </div>


         <div className="flex flex-col gap-3 rounded-3xl border border-[#334155] bg-[#0f172a]/80 px-5 py-4 text-sm">
              <div className="flex items-center justify-between text-gray-300">
                <span>ATS score</span>
                <span className="font-semibold text-white">{report.Atsscore}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-yellow-400" style={{ width: `${report.Atsscore}%` }} />
              </div>
              
              <p className="text-xs text-gray-500">Updated just now • AI-generated insights</p>
            </div>




            <div className="flex flex-col gap-3 rounded-3xl border border-[#334155] bg-[#0f172a]/80 px-5 py-4 text-sm">
              <div className="flex items-center justify-between text-gray-300">
                <span>match score</span>
                <span className="font-semibold text-white">{report.matchscore}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" style={{ width: `${report.matchscore}%` }} />
              </div>
              
              <p className="text-xs text-gray-500">Updated just now • AI-generated insights</p>
            </div>

          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[240px_minmax(0,1fr)_280px]">
          <aside className="rounded-3xl border border-[#334155] bg-[#112240]/80 p-5 shadow-xl">
            <div className="mb-6 flex items-center justify-between text-sm text-gray-400">
              <span>Sections</span>
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-1 text-xs text-indigo-200">Ready</span>
            </div>
            <div className="space-y-3">
              {panelItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setSelectedSection(item.key)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                    selectedSection === item.key
                      ? "border-indigo-400 bg-indigo-500/10 text-white shadow-[0_0_0_1px_rgba(99,102,241,0.3)]"
                      : "border-[#334155] bg-[#0f172a]/60 text-gray-300 hover:border-indigo-400 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm">
                    <span className="text-lg">{item.icon}</span>
                    {item.label}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                    {item.key === "technical" ? report.technicalQuestions.length : item.key === "behavioral" ? report.behavioralQuestions.length : report.preparationplan.length}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-[#334155] bg-[#0f172a]/70 p-4 text-sm text-gray-300">
              <h2 className="mb-3 text-xs uppercase tracking-[0.24em] text-indigo-300">Snapshot</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-gray-400">
                  <span>Technical answers</span>
                  <span>{report.technicalQuestions.length}</span>
                </div>
                <div className="flex items-center justify-between text-gray-400">
                  <span>Behavioral stories</span>
                  <span>{report.behavioralQuestions.length}</span>
                </div>
                <div className="flex items-center justify-between text-gray-400">
                  <span>Plan days</span>
                  <span>{report.preparationplan.length}</span>
                </div>
              </div>
            </div>


            <button onClick={() => generateResumePdf(interviewId)} className="flex items-center mt-3 justify-center cursor-pointer gap-2 rounded-2xl border border-indigo-600 bg-indigo-500/10 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-500/20 transition hover:scale-105">
              <span> <Brain/> Generate Resume PDF</span>
            </button>
          </aside>

          <section className="rounded-3xl border border-[#334155] bg-[#112240]/80 p-6 shadow-xl">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-indigo-300/90">{sectionTitle}</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">What to review next</h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
                  {selectedSection === "roadmap" ? "Focus on planning" : "Focused review"}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
                  {selectedSection === "technical" ? "Deep technical prep" : selectedSection === "behavioral" ? "Soft skill stories" : "5-day plan"}
                </span>
              </div>
            </div>

            {selectedSection !== "roadmap" ? (
              <div className="space-y-4">
               {selectedQuestions.map((item, index) => (
  <article
    key={index}
    className="rounded-3xl border border-[#334155] bg-[#0f172a]/70 overflow-hidden"
  >
    <button
      onClick={() =>
        setOpenQuestion(openQuestion === index ? null : index)
      }
      className="w-full p-5 text-left flex justify-between items-center"
    >
      <div>
        <p className="text-sm text-indigo-300">Q{index + 1}</p>
        <h3 className="text-lg font-semibold text-white mt-1">
          {item.question}
        </h3>
      </div>

      <span className="text-xl text-gray-400">
        {openQuestion === index ? "−" : "+"}
      </span>
    </button>

    {openQuestion === index && (
      <div className="px-5 pb-5">
        <div className="rounded-2xl bg-indigo-500/10 p-3 mb-3">
          <p className="text-sm text-indigo-200">
            <strong>Why interviewer asks:</strong> {item.intention}
          </p>
        </div>

        <div className="rounded-2xl bg-[#15202b] p-4">
          <p className="text-gray-200 leading-7">
            {item.answer}
          </p>
        </div>
      </div>
    )}
  </article>
))}
              </div>
            ) : (
              <div className="space-y-4">
                {report.preparationplan.map((day) => (
                  <article key={day.day} className="rounded-3xl border border-[#334155] bg-[#0f172a]/70 p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-indigo-300">Day {day.day}</p>
                        <h3 className="mt-1 text-xl font-semibold text-white">{day.focus}</h3>
                      </div>
                      <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-200">Plan</span>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-gray-300">
                      {day.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="flex gap-3">
                          <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-400" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="rounded-3xl border border-[#334155] bg-[#112240]/80 p-5 shadow-xl">
            <div className="mb-6 flex items-center justify-between text-sm text-gray-300">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-indigo-300">Skill Gaps</p>
                <p className="mt-1 text-sm text-gray-400">Areas to strengthen before your next interview.</p>
              </div>
              <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-300">{report.skillgaps.length} items</span>
            </div>
            <div className="space-y-3">
              {report.skillgaps.map((gap) => (
                <div
                  key={gap.skill}
                  className={`rounded-3xl border px-4 py-3 text-sm ${severityStyles[gap.severity] || severityStyles.medium}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-white">{gap.skill}</p>
                    <span className="text-[11px] uppercase tracking-[0.24em] text-gray-400">{gap.severity}</span>
                  </div>
                  <p className="mt-2 text-xs text-gray-400">Focus on building confidence in this area with hands-on practice.</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-3xl border border-[#334155] bg-[#0f172a]/70 p-5 text-sm text-gray-300">
              <h3 className="mb-3 text-xs uppercase tracking-[0.3em] text-indigo-300">AI Notes</h3>
              <p className="text-sm leading-6 text-gray-400">
                Your personalized report includes technical and behavioral guidance, plus a structured preparation plan to improve weak spots before the interview.
              </p>
            </div>
           
           <button onClick={handleDeleteReport} className="mt-6 w-full rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-medium text-red-300 hover:bg-red-500/20 transition hover:scale-105">
              Delete Report
           </button>



          </aside>
        </div>
      </div>
    </main>
  );
};

export default Interview;
