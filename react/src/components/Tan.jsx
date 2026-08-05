import { useQuery } from "@tanstack/react-query";

   const fetchProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  
  // 2. Fetch does not throw on 400/500 errors. You must throw manually for useQuery.
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  
  // 3. Native fetch uses response.json(), not response.data (which is for Axios)
  return response.json(); 
};
const Tan = ()=>{

 
    const {data,isLoading,isError,error} = useQuery({
        queryKey:["products"],
        queryFn:fetchProducts
    })
      if (isLoading) return <div>Loading...</div>
  if (isError) return <div>Error: {error.message}</div>

    return(
        <>
         {data?.map((item) => (
        <div key={item.id}>
          {item.title}
        </div>
      ))}
        </>
    )
}

export default Tan;