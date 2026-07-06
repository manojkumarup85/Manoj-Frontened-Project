import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
//import { removeFromWish } from "../Redux/Slicer/WishlistSlicer"

export default function Wishlist(){
    const wishlist=useSelector((state)=>state.wishlist)
    console.log(wishlist)

    let navigate=useNavigate()
    const dispatch=useDispatch()
    return(
        <>
            <h1>Wishlist</h1>
            {
                wishlist.length==0 ? <h1>no Hotel at wishlist</h1> :
             <div style={{
                display:"flex",
                gap:"30px",
                flexWrap:"wrap",
                justifyContent:"center"
            
              }}>
                {
                    wishlist.value.map((el)=>(
                        <div style={{
                            width:"300px",
                            //backgroundColor:"white",
                            border:"2px solid white",
                            padding:"10px 10px",
                            borderRadius:"50px",
                            display:"flex",
                            flexDirection:"column",
                            gap:"40px"
                        }}>
                            <img onClick={()=>{
                                navigate(`/detail/${el.id}`)
                            }} style={{
                                borderRadius:"50px"
                                }} width="300px" src={el.thumbnail} alt=""/>
                            <h2 onClick={()=>{
                                navigate(`/detail/${el.id}`)
                            }}>{el.name}</h2>
                            <div  style={{
                                display:"flex",
                                justifyContent:"space-between"
                                }}>
                                <p>Price :Rs {el.price}/-</p>
                                <p>Location :{el.location}</p>
                            </div>
                            <button style={{
                                padding:"20px 0px",
                                backgroundColor:"red",
                                fontWeight:"bolder",
                                border:"none",
                                borderRadius:"50px"

                                }}
                                onClick={()=>{
                                    dispatch(removeFromWish(el.id))
                                }} 
                                >Remove from wishlist</button>


                        </div>
                    ))
                }


            
            </div>
            }
        
        </>

    )
}