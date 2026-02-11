import { FetchClient } from "../utils/fetchCliente";

interface ZoneResponse {
 id: string;
 name: string;
 description: string;
 capacity: number;
 type: string;
 isActive: boolean;
}
interface SpaceResponse {
 id: string;
 code: string;
 status: string;
 isReserved: boolean;
 idZone: string;
 zoneName: string;
 priority: number;
}

export class ZoneService {
   private baseUrl: string;

    constructor() {
        
        this.baseUrl = "http://zone-core-service:8080/api";
        if (!this.baseUrl) {
            throw new Error("ZONE_SERVICE_URL is not defined in environment variables");
        }
    }   

    getAllZones = async (): Promise<ZoneResponse[]> => {
        const url = `${this.baseUrl}/zones`;

        return await FetchClient.get<ZoneResponse[]>(url);
    };
//crear metodo para obtener los espacios disponibles por zona
    getAvailableSpaces = async (): Promise<SpaceResponse[]> => {
        const url = `${this.baseUrl}/spaces/available`;    

        return await FetchClient.get<SpaceResponse[]>(url);
    };

    getAvailableSpacesbyZone = async (zoneName: string): Promise<SpaceResponse[]> => {
        const url = `${this.baseUrl}/spaces/availableByZone/${encodeURIComponent(zoneName)}`;  
        //crear endpoint en el microservicio de zona  

        return await FetchClient.get<SpaceResponse[]>(url);
    };
    /**
   * Actualiza el estado de un espacio (por ejemplo, marcarlo como ocupado).
   * @param spaceId - ID del espacio a actualizar
   * @param status - Nuevo estado (AVAILABLE, OCCUPIED, MAINTENANCE)
   * @returns Promise con el espacio actualizado
   */
  updateSpaceStatus = async (spaceId: string, status: string): Promise<SpaceResponse> => {
    const url = `${this.baseUrl}/spaces/${spaceId}/status?status=${status}`;
    return await FetchClient.put<SpaceResponse>(url, {});
  };

  /**
   * Obtiene una zona específica por su ID.
   * @param zoneId - ID de la zona a buscar
   * @returns Promise con la zona encontrada
   */
  getZoneById = async (zoneId: string): Promise<ZoneResponse> => {
    const url = `${this.baseUrl}/zones/${zoneId}`;
    return await FetchClient.get<ZoneResponse>(url);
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
  getSpaceByCode = async (code: string): Promise<SpaceResponse> => {
    const url = `${this.baseUrl}/spaces`;
    const allSpaces = await FetchClient.get<SpaceResponse[]>(url);
    
    const space = allSpaces.find(s => s.code === code);
    if (!space) {
      throw new Error(`Espacio con código ${code} no encontrado`);
    }
    
    return space;
  };
  

}