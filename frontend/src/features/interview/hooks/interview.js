import { useContext, useEffect } from "react";
import { InterviewContext } from "../services/interview.context";
import { generateInterviewReport, getInterviewReport, getAllInterviewReports, generateResumepdf} from "../services/interview.api";
import { useParams } from "react-router";





export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { loading, setLoading, report, setReport, reports, setReports } = context
    
     const {interviewId} = useParams()

    if(!context){
        throw new Error("use interview must be use within a interview provider")

    }

   
   const genrateReport = async ({ resume, jobdescription, selfdescription }) => {


      
    setLoading(true)

        let response = null
        
    try {
         response = await generateInterviewReport({ resume, jobdescription, selfdescription })
        setReport(response.interviewReport)
    } catch (err) {
        console.log(err)
    } finally {
        setLoading(false)

    }
    
    return response.interviewReport
    
}


    const fetchReport = async (interviewId) => {
        setLoading(true)

           let response = null
        try {
             response = await getInterviewReport(interviewId)
            setReport(response.interviewReport)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }

        return response.interviewReport
    }


    const fetchAllReports = async () => {
        setLoading(true)

        let response = null
        try {
             response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }

        return response.interviewReports

    }


    const generateResumePdf = async (interviewId) => {
        const response = await generateResumepdf(interviewId);
        const blob = new Blob([response], { type: "application/pdf" });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `resume_${interviewId}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);


        

        return response;

    };


    useEffect(() => {
      
        if(interviewId){
            fetchReport()
        }
    
       else{
        fetchAllReports()
       }


    }, [interviewId])
    


    



    return { loading, report, reports, genrateReport, fetchReport, fetchAllReports, generateResumePdf }


}

