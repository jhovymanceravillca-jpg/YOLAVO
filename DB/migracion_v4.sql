-- Ejecutar UNA sola vez, despues de migracion_v3.sql.
-- Ubicacion GPS opcional del cliente para el recojo y la entrega (la toma el navegador).
SET NAMES utf8mb4;
USE yo_lavo;

ALTER TABLE orders
  ADD COLUMN latitude DECIMAL(10,7) NULL,
  ADD COLUMN longitude DECIMAL(10,7) NULL,
  ADD COLUMN location_accuracy_m SMALLINT UNSIGNED NULL;
