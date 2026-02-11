"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PersonaService = void 0;
const fetchCliente_1 = require("../utils/fetchCliente");
class PersonaService {
    constructor() {
        this.getPersonaByIdentificacion = async (identificacion) => {
            const url = `${this.baseUrl}/personas/identificacion/${identificacion}`;
            return await fetchCliente_1.FetchClient.get(url);
        };
        this.getVehiculoByPlaca = async (placa) => {
            const url = `${this.baseUrl}/vehiculos/placa/${placa}`;
            return await fetchCliente_1.FetchClient.get(url);
        };
        /**
       * Verifica si un vehículo pertenece a una persona específica.
       * @param personaId - ID de la persona
       * @param vehiculoId - ID del vehículo
       * @returns Promise con booleano indicando si pertenece
       */
        this.validateVehiculoBelongsToPersona = async (personaId, vehiculoId) => {
            const url = `${this.baseUrl}/vehiculos/${vehiculoId}/belongs-to/${personaId}`;
            return await fetchCliente_1.FetchClient.get(url);
        };
        this.baseUrl = "http://ms-cliente-service:8081/api";
        if (!this.baseUrl) {
            throw new Error("PERSONA_SERVICE_URL is not defined in environment variables");
        }
    }
}
exports.PersonaService = PersonaService;
