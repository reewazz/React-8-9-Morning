import { useState } from "react"
import { useParams, useSearchParams } from "react-router"

export const Course = ()=> {

        const params = useParams()
        const [searchParams,setSearchParams] = useSearchParams()

            const category = searchParams.get("category")
            const price = searchParams.get("price")
            const rating = searchParams.get ("rating")

            

        // const {name} = params
    return(
<div className="h-[80vh] text-center py-10 text-2xl font-semibold">
    <h1>This is Product details page ....details are below : </h1>
    <h4>Name : {params.name} (from useParams) </h4>
    <h4>Category :  {category} (from useSearchParams) </h4>
    <h4>Price :  {price} (from useSearchParams) </h4>
    <h4>Rating :  {rating} (from useSearchParams) </h4>

</div>
    )
}