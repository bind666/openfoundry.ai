import Button from "./Button"
import Social from "../assets/image2.png"
import Yimage from "../assets/Y.png"

function Description() {
    return (
        <div className="mt-28">
            <div className="text-white text-center">
                <h1 className="text-[59px] font-medium">Ship your AI stack <span className="text-[#49AADE]">10x faster</span></h1>
                <p className="text-[#C6C7C6] mt-3 text-[25px] font-[400] flex flex-col gap-1">
                    <p>OpenFoundry is a seamless developer experience to help</p>
                    <p>you ship open source AI-powered products faster.</p>
                </p>
            </div>
            <div className="flex justify-center mt-4">
                <img src={Social} alt="" className="h-[425px]" />
            </div>
            <p className="text-[#C6C7C6] text-center mt-3 text-[25px] font-[400] flex flex-col gap-1">
                <p>Find the best models for your use case, prototype and fine-</p>
                <p>tune with a few clicks, and ship to your cloud in minutes.</p>
            </p>
            <div className="mt-8 flex flex-col justify-between text-center gap-1">
                <Button />
                <a href="" className="text-white mt-3 underline font-medium"> OpenFoundry is open source. Find us on GitHub.
                </a>
            </div>
            <div className="text-center flex justify-center gap-2 mt-16">
                <p className="text-[#C6C7C6] font-medium">Backed by
                </p>
                <img src={Yimage} className="h-7" alt="" />
            </div>
        </div>
    )
}

export default Description
