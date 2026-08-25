import { useEffect, useRef, useState,useMemo } from "react";
import  axios  from "axios";
import { LifeLine } from "react-loading-indicators";
import "./home.css";
import { Viewer, Worker } from '@react-pdf-viewer/core';
import { searchPlugin } from '@react-pdf-viewer/search';

import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/search/lib/styles/index.css';
function Getfile() {

  const [filepdf, setfilepdf] = useState();
  const [icon, seticon] = useState(false);
  const [quastion, setquastion] = useState();
  const [input, setinput] = useState();
  const [pdfselect, setpdfselect] = useState();
  const [pdfchoosen, setpdfchoosen] = useState("");
  const [display, setdisplay] = useState([]);
  const [ai,setai]=useState()
  const [pdfname,setpdfname]=useState()
const searchPluginInstance = searchPlugin();
const { highlight, clearHighlights, jumpToMatch } = searchPluginInstance;


// hi im just here to check stuff

  const refbtn = useRef(null);
  const scrollRef = useRef(null);
  useEffect(() => {
    const order = "give me";

    const fetching = async () => {
      try {
        const responde = await axios.get(
          "/auth/getpdfnames",
          { withCredentials: true }
        );
        const pdf = responde.data.mapping;
        setpdfselect(pdf);
      } catch (error) {}
    };

    fetching();
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [display]);

  function hundelFile(e) {
    const file = refbtn.current.click();
  }

  useEffect(() => {
    setquastion({ user: input });
  }, [input]);

  async function quastionUser() {
    setdisplay((pre) => [
      ...pre,
      {
        userQuastion: input,
      },
    ]);

    setinput("");
    
    if (!quastion && pdfchoosen) return;

    try {
      const res = await axios.post(
   `/auth/quastion/${pdfchoosen}`,
        quastion,
        {
          withCredentials: true,
          timeout: 12000,
        }
      );
      setquastion({ user: "" });
      const ai = res.data.message;
 
        setai(ai)
 
      setdisplay((pre) => [
        ...pre,
        {
          answer: ai,
        },
      ]);
    } catch (error) {
      console.log(error);
    }
  }

  
  async function sendtobackend() {
    if (!filepdf) return;

    seticon(true);

    const formdata = new FormData();
    formdata.append("file", filepdf);

    try {
      const responde = await axios.post(`/auth/hundlpdf`,formdata,{ timeout: 12000,withCredentials: true });


      if (responde.data === "file was saved") {
        setTimeout(() => {
          seticon("");
        }, 0);
      }
    } catch (error) {
      console.log(error);
      seticon("");
    }
  }
useEffect(()=>{
  setpdfname('')
    const func=async()=>{
      if(!pdfchoosen)return
      try {
       const respo= await axios.get(`/auth/getpdffull/${pdfchoosen}`,{
        withCredentials:true ,
        timeout:120000
      })
      const pdfname=respo.data.message.pdf_path 
      const slash=pdfname[10]
      const opsiteSlash='/'
      const replce=pdfname.replace(slash,opsiteSlash)
      setpdfname(replce)
      } catch (error) {
        console.log(error)
      }
  }
  
func()
  },[pdfchoosen])
  
    useEffect(()=>{
  clearHighlights()
  if(!ai) return
  const chunki=ai.slice(0,20)
  setTimeout(()=>{
    
    const result=highlight([chunki]);
   
jumpToMatch(0);
  },1000)

},[ai])
console.log(pdfname)
  return (
    <>
      <div className="page">
        <div className="chooce-pdf">
          <select
            onChange={(e) => setpdfchoosen(e.target.value)}
            className="select"
          >
            <option>SELECT YOUR PDF</option>

            {pdfselect?.map((item, index) => (
              <option key={index} value={item||''}>
                {item}
              </option>
            ))}
          </select>
          <div style={{overflow:'auto'}}>
                <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
            
            {pdfname? <Viewer
                  
                fileUrl={`/${pdfname}`}
                plugins={[searchPluginInstance]}
            />:<div style={{width:'100%', display:'flex',justifyContent:'center'
            }}><img style={{width:'70%'}} src="/not-found.gif" /></div>}
           
        </Worker>
          </div>
      
        </div>

        <div className="ai-box">
          <div className="display">
            {display?.map((item, index) => (
              <div key={index}>
                <div
                  className={item.userQuastion ? "user-quastion" : ""}
                >
                  <div>
                    {item.userQuastion ? (
                      <img className="acount" src="/Account.gif" />
                    ) : (
                      ""
                    )}
                  </div>

                  <div>
                    {item.userQuastion ? item.userQuastion : ""}
                  </div>
                </div>

                <div
                  className={item.answer ? "ai-answer" : ""}
                  ref={scrollRef}
                >
                  <div>
                    {item.answer ? (
                      <img className="ai-icon" src="/Ai Service.gif" />
                    ) : (
                      ""
                    )}
                  </div>

                  <div>{item.answer}</div>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: "0.3%",
              alignItems: "center",
              height: "8%",
            }}
          >
            <input
              value={input||''}
              onChange={(e) => setinput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  quastionUser();
                }
              }}
              className="quastion-input"
            />

            <button className="input-btn">
              <img style={{ width: "50%" }} src={`/connection.png`} />
            </button>
          </div>
        </div>

        <div className="input-box">
          <div>
            {icon === true ? (
              <LifeLine
                color="#32cd32"
                size="medium"
                text=""
                textColor=""
              />
            ) :''}
          </div>

          <div className="pdf-upload">
            <button className="icon-btn" onClick={hundelFile}>
              <img className="icon" src={`/pdf.gif`} />
            </button>

            <p>
              {filepdf ? (
                <img className="ok-icon" src="/verified.gif" />
              ) : (
                "UPLOAD PDF"
              )}
            </p>

            <input
              onChange={(e) => setfilepdf(e.target.files[0])}
              className="input"
              ref={refbtn}
              placeholder="PDF"
              type="file"
              accept="application/pdf"
            />
          </div>

          <div className="scan-box">
            <button className="scan" onClick={sendtobackend}>
              scan
            </button>
            

          </div>
        </div>
      </div>
    </>
  );
}

export default Getfile;