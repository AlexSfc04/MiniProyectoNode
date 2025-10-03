// index.js

import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import axios from "axios";
import ora from "ora";
import chalk from "chalk";

// Configuración de yargs para manejar argumentos de línea de comandos

const argv = yargs(hideBin(process.argv))
    .option("liga", { type: "String", demandOption: true, describe: "Liga (ej: LaLiga, PL, etc.)"})
    .option("clasificacion", { type: "boolean", describe: "Mostrar clasificación"})
    .option("partidos", { type: "boolean", describe: "Mostrar próximos partidos"})
    .help()
    .argv;

// Datos de ejemplo: sustituir con una API real

const API_URL =  "https://api-football-v1.rapidapi.com/v3";
const API_KEY = "23112004"; 

async function obtenerClasificacion(ligaCode) {
    const spinner = ora("Cargando clasificación...").start();
    try {
        const res = await axios.get (
            `${API_URL}/standings?league=${ligaCode}&season=2023`,
            { headers: { "X-RapidAPI-Key": API_KEY }}
        );

        spinner.succeed("Datos cargados");
    

    const tabla = res.data.response[0].league.standings[0];
    tabla.forEach(equipo => {
        console.log(
            chalk.green(`#${equipo.rank}`),
            chalk.blue(equipo.team.name),
            chalk.yellow(`Puntos: ${equipo.points} pts`),
        );
    });
    } catch (error) {
    spinner.fail("ERROR 407: no se pueden cargar datos de la API");
    console.error(chalk.red(error.message));
}

async function obtenerProximosPartidos(ligaCode) {
    const spinner = ora("Cargando proximos partidos...").start();
    try {
        const res = await axios.get (
            `${API_URL}/fixtures?league=${ligaCode}&season=2023&next=5`,
            { headers: { "X-RapidAPI-Key": API_KEY }}
        );
        spinner.succeed("Datos cargados");
        
    }
    
}


