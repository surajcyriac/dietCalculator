import axios from "axios";

const commonAPI = async (httpMethod,url,reqBody,reqHeader)=>{
    const reqConfig = {
        method:httpMethod,
        url,
        data:reqBody,
        headers:reqHeader?reqHeader:{"Content-Type":"application/json"}
    }
    return await axios(reqConfig).then(res=>{
        return res
    }).catch(err=>{
        return err
    })
}

export default commonAPI

// import axios from "axios";

// const commonAPI = async (httpMethod, url, reqBody = {}, reqHeader = {"Content-Type": "application/json"}, params = {}) => {
//     const reqConfig = {
//         method: httpMethod,
//         url,
//         data: reqBody,
//         headers: reqBody instanceof FormData? 
//          { ...reqHeader, "Content-Type": "multipart/form-data" }:reqHeader,
//         params: params
//     };
//     try {
//         const response = await axios(reqConfig);
//         return response;
//     } catch (error) {
//         return error;
//     }
// };

// export default commonAPI;