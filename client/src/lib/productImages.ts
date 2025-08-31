import luxuryWheelchair from "@assets/generated_images/Luxury_wheelchair_premium_design_b2f3c3d2.png";
import premiumHospitalBed from "@assets/generated_images/Premium_hospital_bed_design_79b91c16.png";
import premiumBloodPressureMonitor from "@assets/generated_images/Premium_blood_pressure_monitor_85effb90.png";
import premiumMobilityWalker from "@assets/generated_images/Premium_mobility_walker_design_bd80f866.png";
import smartHealthMonitoringSystem from "@assets/generated_images/Smart_health_monitoring_system_457d330a.png";
import premiumTherapyEquipmentKit from "@assets/generated_images/Premium_therapy_equipment_kit_b533ff99.png";
import premiumOxygenConcentrator from "@assets/generated_images/Premium_oxygen_concentrator_device_2be1fce2.png";

export const productImages: Record<string, string> = {
  luxury_wheelchair_premium: luxuryWheelchair,
  premium_hospital_bed: premiumHospitalBed,
  premium_blood_pressure_monitor: premiumBloodPressureMonitor,
  premium_mobility_walker: premiumMobilityWalker,
  smart_health_monitoring_system: smartHealthMonitoringSystem,
  premium_therapy_equipment_kit: premiumTherapyEquipmentKit,
  premium_oxygen_concentrator: premiumOxygenConcentrator,
};

export function getProductImage(imageKey: string): string {
  return productImages[imageKey] || "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300";
}