// const Button= ()=>{
//     return(
//         <>
//         </>
//     )
// }

// export default Button


 export const Button= ({size,text})=>{
    return(
        <>
        {/* {size === "sm" ? 
        <button className="p-2"></button> :
         <button className="p-4"></button> 
        } */}

        <button className={`${size==="sm" ? "p-2": "p-4"} border border-amber-400`}>
          {text}
        </button>
        </>
    )
}



