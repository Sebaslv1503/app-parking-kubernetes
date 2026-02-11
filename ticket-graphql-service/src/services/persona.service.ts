import { NumericType } from "typeorm";  
import { FetchClient } from "../utils/fetchCliente";

interface PersonaResponse {
 id: string;
 identificacion: string;
nombre: string;
 email: string;
 telefono: string;
 activo: boolean;
}
interface VehiculoResponse {
 id: string;
 placa: string;
 marca: string;
 modelo: string;
 color: string;
 anioFabricacion: number;
 tipoVehiculo: string;
 propietarioId: string;
 nombrePropietario: string;
 fechaRegistro: string;
 impuesto: number;
 activo: boolean;
}


export class PersonaService {
    private baseUrl: string;
   
       constructor() {
           
           this.baseUrl = "http://ms-cliente-service:8081/api";
           if (!this.baseUrl) {
               throw new Error("PERSONA_SERVICE_URL is not defined in environment variables");
           }
       }   

       getPersonaByIdentificacion = async (
        identificacion: string): Promise<PersonaResponse> => {
              const url = `${this.baseUrl}/personas/identificacion/${identificacion}`;
              return await FetchClient.get<PersonaResponse>(url);
            
    };

    getVehiculoByPlaca = async (
        placa: string): Promise<VehiculoResponse> => {
              const url = `${this.baseUrl}/vehiculos/placa/${placa}`;
              return await FetchClient.get<VehiculoResponse>(url);
    };
    /**
   * Verifica si un vehículo pertenece a una persona específica.
   * @param personaId - ID de la persona
   * @param vehiculoId - ID del vehículo
   * @returns Promise con booleano indicando si pertenece
   */
  validateVehiculoBelongsToPersona = async (
  personaId: string,
  vehiculoId: string
): Promise<boolean> => {

  const url = `${this.baseUrl}/vehiculos/${vehiculoId}/belongs-to/${personaId}`;

  return await FetchClient.get<boolean>(url);
};




}


