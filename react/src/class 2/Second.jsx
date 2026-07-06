import { useEffect, useState } from "react"

export function ProductsListings(){
    let [current,setCurrent]=useState(0);
    let [totalCount,setTotalCount]=useState(0)
    let PAGE_SIZE=33;
    let url=`https://demohotelsapi.pythonanywhere.com/hotels?limit=${PAGE_SIZE}&skip=${PAGE_SIZE*current}`
    let [data,setData]=useState([]);
    async function dataFetch(){
        let res=await fetch(url)
        let hotelsData=await res.json()
        // console.log(hotelsData.count)
        setTotalCount(hotelsData.count)
        setData(hotelsData.data);
    }
    useEffect(()=>{
        dataFetch()
    },[current])
    console.log(data);
    console.log(totalCount)

    let no_of_pages=Math.ceil(totalCount/PAGE_SIZE)
    console.log(no_of_pages)

    let start=current*PAGE_SIZE;
    let end=start+PAGE_SIZE
    return(
        <>
            <div style={{display:"flex",flexDirection:"column",gap:"30px"}}>
                {
                    data.map((el)=>(
                        <Product all={el} id={el.id} name={el.name} thumbnail={el.thumbnail} des={el.description} location={el.location} rating={el.rating} price={el.price}/>
                    ))
                }
            </div>
             <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "20px",
                    flexWrap: "wrap",
                }}
            >
                <button
                    onClick={() => setCurrent((prev) => prev - 1)}
                    disabled={current === 0}
                >
                    Previous
                </button>

                {/* First Page */}
                <button
                    onClick={() => setCurrent(0)}
                    style={{
                        backgroundColor: current === 0 ? "blue" : "white",
                        color: current === 0 ? "white" : "black",
                    }}
                >
                    1
                </button>

                {/* Left Dots */}
                {current > 2 && <span>...</span>}

                {/* Previous Page */}
                {current > 1 && (
                    <button onClick={() => setCurrent(current - 1)}>
                        {current}
                    </button>
                )}

                {/* Current Page */}
                {current !== 0 && current !== no_of_pages - 1 && (
                    <button
                        style={{
                            backgroundColor: "blue",
                            color: "white",
                        }}
                    >
                        {current + 1}
                    </button>
                )}

                {/* Next Page */}
                {current < no_of_pages - 2 && (
                    <button onClick={() => setCurrent(current + 1)}>
                        {current + 2}
                    </button>
                )}

                {/* Right Dots */}
                {current < no_of_pages - 3 && <span>...</span>}

                {/* Last Page */}
                {no_of_pages > 1 && (
                    <button
                        onClick={() => setCurrent(no_of_pages - 1)}
                        style={{
                            backgroundColor:
                                current === no_of_pages - 1
                                    ? "blue"
                                    : "white",
                            color:
                                current === no_of_pages - 1
                                    ? "white"
                                    : "black",
                        }}
                    >
                        {no_of_pages}
                    </button>
                )}

                <button
                    onClick={() => setCurrent((prev) => prev + 1)}
                    disabled={current === no_of_pages - 1}
                >
                    Next
                </button>
            </div>
        </>
    );
}
export function Product({ all,id,name,thumbnail,des,location,rating,price}){
    const navigate=useNavigate()

    function toDetail(id){
        navigate(`/details/${id}`)
    }
    let dispatch=useDispatch()
  
    return(
        <div style={{display:"flex",gap:"20px",border:"2px solid white",padding:"30px",borderRadius:"30px"}}>
            <div onClick={()=>{toDetail(id)}}>
                <img width="300px" height="250px"  src={thumbnail} alt="" />
            </div>
            <div style={{display:"flex",gap:"20px",flexDirection:"column",textAlign:"left"}}>
                <h2 onClick={()=>{toDetail(id)}}>{name}</h2>
                <p onClick={()=>{toDetail(id)}}>{des.slice(0,200)}...</p>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                    <p>Location : {location}</p>
                    <p><StarRating rating={rating}/></p>
                </div>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                    <p>Price :{price}</p>
                    <button style={{backgroundColor:"white",color:"black",border:"none",padding:"10px 20px"}}
                    onClick={()=>{
                        dispatch((addToWish(all)))
                        navigate("/wishlist")
                    }}
                    >Move to WishList</button>
                </div>
            </div>
        </div>
    )
}

import { IoStarSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import reducer, { addToWish } from "./Redux/Slicer/WishlistSlicer";
import { useDispatch } from "react-redux";
function StarRating({rating}){
    let stars=[];
    for(let i=1;i<=Math.ceil(rating);i++){
        stars.push(<IoStarSharp color="yellow"/>)
    }

    return stars;
}