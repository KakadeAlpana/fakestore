import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
export function FakestoreSearch(){

    const [searchparam] = useSearchParams();
    const [products, setProducts] = useState([]);

    useEffect(()=>{
        const category = searchparam.get('search');

        if(category){
            axios.get(`https://fakestoreapi.com/products/category/${category}`)
            .then(response=>{
                setProducts(response.data);
            })
        }
    },[searchparam]);

    return(
        <div>
            <h3>Search Results</h3>
            <div className="d-flex flex-wrap">
                    {
                        products.map(product=>
                            <div key={product.id} className="card m-2" style={{width:'120px'}}>
                                <img src={product.image} className="card-img-top" height="100" />
                                <div className="card-footer">
                                    <Link className="btn btn-warning w-100" to={`/details/${product.id}`}>
                                        Details
                                    </Link>
                                </div>
                            </div>
                        )
                    }
            </div>
        </div>
    )
}
