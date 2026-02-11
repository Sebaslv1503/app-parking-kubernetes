"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoneService = void 0;
const fetchCliente_1 = require("../utils/fetchCliente");
class ZoneService {
    constructor() {
        this.getAllZones = async () => {
            const url = `${this.baseUrl}/zones`;
            return await fetchCliente_1.FetchClient.get(url);
        };
        //crear metodo para obtener los espacios disponibles por zona
        this.getAvailableSpaces = async () => {
            const url = `${this.baseUrl}/spaces/available`;
            return await fetchCliente_1.FetchClient.get(url);
        };
        this.getAvailableSpacesbyZone = async (zoneName) => {
            const url = `${this.baseUrl}/spaces/availableByZone/${encodeURIComponent(zoneName)}`;
            //crear endpoint en el microservicio de zona  
            return await fetchCliente_1.FetchClient.get(url);
        };
        /**
       * Actualiza el estado de un espacio (por ejemplo, marcarlo como ocupado).
       * @param spaceId - ID del espacio a actualizar
       * @param status - Nuevo estado (AVAILABLE, OCCUPIED, MAINTENANCE)
       * @returns Promise con el espacio actualizado
       */
        this.updateSpaceStatus = async (spaceId, status) => {
            const url = `${this.baseUrl}/spaces/${spaceId}/status?status=${status}`;
            return await fetchCliente_1.FetchClient.put(url, {});
        };
        /**
         * Obtiene una zona específica por su ID.
         * @param zoneId - ID de la zona a buscar
         * @returns Promise con la zona encontrada
         */
        this.getZoneById = async (zoneId) => {
            const url = `${this.baseUrl}/zones/${zoneId}`;
            return await fetchCliente_1.FetchClient.get(url);
        };
        /**
         * Verifica si un vehículo pertenece a una persona específica.
         * @param personaId - ID de la persona
         * @param vehiculoId - ID del vehículo
         * @returns Promise con booleano indicando si pertenece
         */
        /**
         * Obtiene un espacio específico por su código.
         * @param code - Código del espacio a buscar
         * @returns Promise con el espacio encontrado
         */
        this.getSpaceByCode = async (code) => {
            const url = `${this.baseUrl}/spaces`;
            const allSpaces = await fetchCliente_1.FetchClient.get(url);
            const space = allSpaces.find(s => s.code === code);
            if (!space) {
                throw new Error(`Espacio con código ${code} no encontrado`);
            }
            return space;
        };
        this.baseUrl = "http://zone-core-service:8080/api";
        if (!this.baseUrl) {
            throw new Error("ZONE_SERVICE_URL is not defined in environment variables");
        }
    }
}
exports.ZoneService = ZoneService;
