import axios from "axios";


const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,  // ✅ correct
    withCredentials: true,
})


 export const generateInterviewReport = async ({ resume, jobdescription, selfdescription }) => {
   
    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jobdescription", jobdescription);
    formData.append("selfdescription", selfdescription);
  

    const response = await api.post("/api/interview", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })

    return response.data;

 }
    

  export const getInterviewReport = async (interviewId) => {
    const response = await api.get(`/api/interview/report/${interviewId}`);
    return response.data;
  };
  



  export const getAllInterviewReports = async () => {
    const response = await api.get("/api/interview/report");
    return response.data;
  };

  
  export const generateResumepdf = async (interviewId) => {
    const response = await api.post(`/api/interview/resume/pdf/${interviewId}`, {}, {
        responseType: "blob"
    });
    return response.data;
  };
  

  export const deleteReport = async (interviewId) => {
    const response = await api.delete(`/api/interview/delete/${interviewId}`);

    return response.data;
  };
  
  













  