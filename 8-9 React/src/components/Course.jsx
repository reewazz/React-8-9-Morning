import { useParams } from "react-router"

export const Course = ()=> {

        const params = useParams()
        console.log(params,"params in course")
        // const {name} = params
    return(
        <h1 className="text-center text-white bg-orange-400 font-bold">This is course page of {params.name}</h1>
    )
}