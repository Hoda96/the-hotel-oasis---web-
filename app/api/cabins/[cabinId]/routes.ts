import { getBookedDatesByCabinId, getCabin } from "@/app/_libs/data-service";

export default async function GET(request: Request, { params }: { params: { cabinId: string } }) {
    const {cabinId}= params;
    try {
        const [cabin, bookedDates]=await  Promise.all([
             getCabin(cabinId),
             getBookedDatesByCabinId(cabinId)
        ])
        return Response.json({cabin, bookedDates})
        
    } catch {
       return Response.json({message: 'Cabin was NOT found :('})
    }
    
 return  Response.json({id: cabinId})
    
}