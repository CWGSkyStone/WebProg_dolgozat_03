/*
* File: app.js
* Author: Szabó József
* Copyright: 2026, Szabó József
* Group: Szoft-I/N
* Date: 2026-05-27
* Github: https://github.com/CWGSkyStone
* Licenc: MIT
*/

import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import getResearchers from './researcherService.js'

const doc = {
    researcherBody: document.querySelector('#researcherBody')
}
const researcherList = await getResearchers()

var rows = ""

researcherList.forEach(researcher => {
    var row = `
        <tr>
            <td>${researcher.id}</td>
            <td>${researcher.full_name}</td>
            <td>${researcher.specialization}</td>
            <td>${researcher.affiliation}</td>
            <td>${researcher.experience_years}</td>
        </tr>
    `
        rows += row
});

doc.researcherBody.innerHTML = rows