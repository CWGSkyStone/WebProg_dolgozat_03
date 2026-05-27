/*
* File: researcherService.js
* Author: Szabó József
* Copyright: 2026, Szabó József
* Group: Szoft-I/N
* Date: 2026-05-27
* Github: https://github.com/CWGSkyStone
* Licenc: MIT
*/

const URL = 'http://localhost:8000/api/researchers'

async function getResearchers(){
    const response = await fetch(URL)
    const result = await response.json()
    if(result.success) return result.data
    else throw new Error(result.message)
}


export default getResearchers