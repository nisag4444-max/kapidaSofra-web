import {useEffect} from 'react'
import api from '../../api/index.js'
import { useDispatch , useSelector} from 'react-redux'
import ActionTypes from '../../redux/actionsTypes.js' 

const Home = () => {
  const {isLoading, error, restaurants} = useSelector((state)=>state.restaurantReducer)

    const dispatch = useDispatch();
  useEffect(()=>{
    dispatch({type:ActionTypes.REST_LOADING});
    
    api
    .get("/restaurants")
    .then((res)=> dispatch({type:ActionTypes.REST_SUCCESS, payload:res.data}))
    .catch((err)=> dispatch({type:ActionTypes.REST_ERROR, payload:err}))
  }, [dispatch]);

    console.log(isLoading, error, restaurants);
  return (
    <div>
      <h1>Anasayfa</h1>
      <hr />
      {isLoading ? <p>Yükleniyor...</p> : error ? <p>Hata oluştu</p> : restaurants.map((i)=>(<h1>{i.name}</h1>))}
      
    </div>
  )
}

export default Home