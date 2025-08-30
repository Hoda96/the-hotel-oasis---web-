import { getCabins } from "../_libs/data-service";
import { Cabin } from "../types";
import CabinCard from "./CabinCard";
// import { unstable_cache as noStore } from "next/cache";

export default async function CabinList({ filter }: { filter: string }) {
    // noStore();

    const cabins = await getCabins()
    console.log({ cabins });
    if (!cabins.length) return

    let filteredCabins;
    switch (filter) {
        case "small":
            filteredCabins = cabins.filter((cabin) => cabin.maxCapacity <= 3);
            break;
        case "medium":
            filteredCabins = cabins.filter((cabin) => cabin.maxCapacity > 3 && cabin.maxCapacity <= 7);
            break;
        case "large":
            filteredCabins = cabins.filter((cabin) => cabin.maxCapacity >= 8);
            break;
        case "all":
            filteredCabins = cabins;
            break;
        default:
            filteredCabins = cabins;
    }
    console.log({ filteredCabins });


    return (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
            {filteredCabins?.map((cabin: Cabin) =>
                <CabinCard cabin={cabin} key={cabin.id} />
            )}
        </div>
    )
}

