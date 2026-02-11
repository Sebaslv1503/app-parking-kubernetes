import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.util.Collections;
import java.util.Enumeration;

public class NetworkInfo {

    /**
     * Obtiene el hostname de la computadora
     */
    public static String getHostname() {
        try {
            return InetAddress.getLocalHost().getHostName();
        } catch (Exception e) {
            return "Unknown";
        }
    }

    /**
     * Obtiene la dirección IP local (IPv4)
     * Busca en las interfaces de red disponibles
     */
    public static String getLocalIP() {
        try {
            Enumeration<NetworkInterface> interfaces = NetworkInterface.getNetworkInterfaces();
            
            for (NetworkInterface netInterface : Collections.list(interfaces)) {
                // Saltar interfaces inactivas y loopback
                if (netInterface.isUp() && !netInterface.isLoopback()) {
                    Enumeration<InetAddress> addresses = netInterface.getInetAddresses();
                    
                    for (InetAddress address : Collections.list(addresses)) {
                        // Solo IPv4 (clase A, B, C)
                        if (address.getAddress().length == 4 && !address.isLoopbackAddress()) {
                            return address.getHostAddress();
                        }
                    }
                }
            }
        } catch (SocketException e) {
            e.printStackTrace();
        }
        return null;
    }

    /**
     * Obtiene la dirección IP actual (forma alternativa)
     */
    public static String getLocalIPSimple() {
        try {
            return InetAddress.getLocalHost().getHostAddress();
        } catch (Exception e) {
            return "Unknown";
        }
    }

    /**
     * Imprime la información completa del host e IP
     */
    public static void printNetworkInfo() {
        System.out.println("=== Información de Red ===");
        System.out.println("Hostname: " + getHostname());
        System.out.println("Dirección IP Local: " + getLocalIP());
        System.out.println("IP Alternativa: " + getLocalIPSimple());
    }

    // Para pruebas
    public static void main(String[] args) {
        printNetworkInfo();
    }
}
