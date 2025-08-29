CREATE DEFINER=`hcnc`@`%` PROCEDURE `hcnc_msa`.`SP_TCA0050`(
    IN P_TYPE VARCHAR(10),
    IN P_DATE_FROM VARCHAR(50),
    IN P_DATE_TO VARCHAR(50),
    IN P_EQUIPMENT_NAME VARCHAR(50)
)
BEGIN
    IF P_TYPE = '' OR P_TYPE = 'Q' THEN
    SELECT * FROM (
    SELECT '챔버1' AS EQUIPMENT_NAME,
           100.0 AS NORMAL_OPERATION_RATE,     -- 정상 가동률(%)
           0.0 AS PLANNED_STOP_RATE,           -- 계획정지율(%)  
           0.0 AS UNPLANNED_STOP_RATE          -- 비계획정지율(%)
    UNION ALL
    SELECT '라인운휴', 100.0, 0.0, 0.0
    UNION ALL
    SELECT '조업시간', 100.0, 0.0, 0.0
    UNION ALL
    SELECT '물량대기', 0.0, 4.7, 0.0
    UNION ALL
    SELECT '휴식', 0.0, 0.0, 0.0
    UNION ALL
    SELECT 'OPCap비', 83.4, 0.0, 0.0
    UNION ALL
    SELECT '고장시간', 0.0, 0.0, 1.2
    UNION ALL
    SELECT '공정대기', 0.0, 0.0, 0.5
    UNION ALL
    SELECT '준비시간', 0.0, 1.4, 6.8
    UNION ALL
    SELECT '품목활동교체', 0.0, 10.5, 0.9
    UNION ALL
    SELECT '순간정지', 0.0, 0.0, 0.8
    UNION ALL
    SELECT '비계획기타', 0.0, 0.0, 0.0
    UNION ALL
    SELECT '시간가동률', 73.2, 0.0, 0.0
) AS T
WHERE (P_DATE_FROM IS NULL OR P_DATE_FROM = '' OR DATE('2024-12-23') >= P_DATE_FROM)
  AND (P_DATE_TO IS NULL OR P_DATE_TO = '' OR DATE('2024-12-23') <= P_DATE_TO)
  AND (P_EQUIPMENT_NAME IS NULL OR P_EQUIPMENT_NAME = '' OR EQUIPMENT_NAME LIKE '%' || P_EQUIPMENT_NAME || '%')
ORDER BY 
  CASE EQUIPMENT_NAME 
    WHEN '챔버1' THEN 1
    WHEN '라인운휴' THEN 2
    WHEN '조업시간' THEN 3
    WHEN '물량대기' THEN 4
    WHEN '휴식' THEN 5
    WHEN 'OPCap비' THEN 6
    WHEN '고장시간' THEN 7
    WHEN '공정대기' THEN 8
    WHEN '준비시간' THEN 9
    WHEN '품목활동교체' THEN 10
    WHEN '순간정지' THEN 11
    WHEN '비계획기타' THEN 12
    WHEN '시간가동률' THEN 13
    ELSE 999
  END;
    END IF;
END