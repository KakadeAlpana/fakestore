import { useEffect, useState } from "react"
import axios from 'axios';
import { Link } from "react-router-dom";

export function FakestoreHome() {
    const[categories,setCategories]= useState([]);

    function LoadCatrgories(){
        axios.get("https://fakestoreapi.com/products/categories")
        .then((res =>{
            setCategories(res.data);
        }))
    }

    useEffect(()=>{
        LoadCatrgories()
    },[])



    return(
        <div className="container-fluid p-2 bg-light-subtle">
            <div className="row">
                <div className="col-3">
                    <h4>Categories</h4>
                    <ul className="list-group">
                        {
                            categories.map((category,index)=> <li key={index} className="list-group-item">
                                <Link to={`/products/${category}`}>{category}</Link>
                                </li>)
                        }
                    </ul>
                </div>
                <div className="col-9">

                </div>
            </div>
        </div>
    )
}