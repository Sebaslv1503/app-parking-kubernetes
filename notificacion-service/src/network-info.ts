import * as os from 'os';

export class NetworkInfo {
  // Obtiene el hostname de la computadora
  
  static getHostname(): string {
    return os.hostname();
  }

  // Obtiene la dirección IP local (IPv4) 
  static getLocalIP(): string | null {
    const interfaces = os.networkInterfaces();
    
    for (const name of Object.keys(interfaces)) {
      const ifaceList = interfaces[name];
      if (ifaceList) {
        for (const iface of ifaceList) {
          // IPv4 y que no sea loopback
          if (iface.family === 'IPv4' && !iface.internal) {
            return iface.address;
          }
        }
      }
    }
    
    return null;
  }

  // Obtiene todas las interfaces de red disponibles

  static getAllNetworkInterfaces() {
    return os.networkInterfaces();
  }

  // Imprime la información completa del host e IP

  static printNetworkInfo(): void {
    console.log('=== Información de Red ===');
    console.log(`Hostname: ${this.getHostname()}`);
    console.log(`Dirección IP Local: ${this.getLocalIP()}`);
    console.log('\n=== Todas las Interfaces ===');
    console.log(JSON.stringify(this.getAllNetworkInterfaces(), null, 2));
  }
}

if (require.main === module) {
  NetworkInfo.printNetworkInfo();
}
