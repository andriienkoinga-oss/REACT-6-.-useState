import { useState } from "react";
import './style.css'

function Rating() {
    const [ratingValue, setRatingValue] = useState(0)

    const ratingList = [
        'https://www.shutterstock.com/image-vector/two-stars-icon-vector-260nw-1316819486.jpg',
        'https://t3.ftcdn.net/jpg/19/97/84/24/360_F_1997842447_eZ7ht0cAkZ1bXCzHCiTvdfJkS0pnvUeg.jpg',
        'https://t4.ftcdn.net/jpg/15/34/45/37/360_F_1534453793_0l7BL5dVLrXQHVuD4zFIkU93ay4ZMWah.jpg',
        'https://media.istockphoto.com/id/1006074668/vector/five-stars-rating-vector-icon.jpg?s=612x612&w=0&k=20&c=SyV8wKdo-Xw_bP_1dQR_pyTIcBhpVcVEhcCO-J6Y2Xc='
  ]

  return(
    <>
        <div className="images">
            <img src={ratingList[ratingValue]} alt="rating" width={200} />
        </div>
        
        <div className="buttons">
            <button onClick={() => setRatingValue(0)}>Плохо</button>
            <button onClick={() => setRatingValue(1)}>Приемлемо</button>
            <button onClick={() => setRatingValue(2)}>Хорошо</button>
            <button onClick={() => setRatingValue(3)}>Отлично</button>
        </div>
    </>
  )
}
export default Rating;