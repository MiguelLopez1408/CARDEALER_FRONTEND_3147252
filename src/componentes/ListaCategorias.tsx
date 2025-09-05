import React, {useState, useEffect} from 'react'
import axios from 'axios'

export default function ListaCategorias() {
    const [aspirantes, setAspirantes] = useState([])


    useEffect(() => {

        //definir funcion para traer datos 
        // aspirantes desde el backend

        async function traerAspirantes() {

            //traer response desde el backend
            const response = await axios.get('http://localhost:3010/marcas')
            //almacenar datos en el estado
            setAspirantes(response.data)
        }
        //llamar a la funcion
        traerAspirantes()
    }, [])

    return (
   <>   
   
    <h1>  Lista de Roles </h1>
    <table>
        
      <thead>

        <tr>
          <th>Id</th>
          <th>Nombre</th>
        </tr>

      </thead>
      <tbody>
        {
          aspirantes.map(( b:any ) =>(
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.name}</td>
            </tr>
          ))
        }
      </tbody>

      </table>

   </>
  )
}