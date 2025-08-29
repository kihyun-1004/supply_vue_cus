CREATE DEFINER=`hcnc`@`%` PROCEDURE `hcnc_msa`.`SP_TCA0051`(
    IN P_TYPE VARCHAR(10),
    IN P_DATE_FROM VARCHAR(50),
    IN P_DATE_TO VARCHAR(50),
    IN P_EQUIPMENT_NAME VARCHAR(50)
)
BEGIN
    IF P_TYPE = '' OR P_TYPE = 'Q' THEN
SELECT * FROM (
    SELECT '12/23(목)' AS OPERATION_DATE_LABEL,
           DATE('2024-12-23') AS OPERATION_DATE,
           630 AS OPERATION_TIME_MIN,           -- 전체 가동시간(분)
           1770 AS STOP_TIME_MIN,               -- 전체 정지시간(분)
           900 AS PLANNED_STOP_TIME_MIN,        -- 전체 계획정지시간(분)
           930 AS ETC_TIME_MIN,                 -- 전체 기타시간(분)
           72.6 AS OPERATION_RATE,              -- 전체 가동률(%)
           27.4 AS STOP_RATE                    -- 전체 비가동률(%)
    UNION ALL
    SELECT '12/24(금)', DATE('2024-12-24'), 970, 2030, 760, 560, 66.8, 33.2
    UNION ALL
    SELECT '12/25(토)', DATE('2024-12-25'), 370, 2330, 1130, 690, 68.9, 31.1
    UNION ALL
    SELECT '12/26(일)', DATE('2024-12-26'), 520, 3480, 70, 250, 95.2, 4.8
    UNION ALL
    SELECT '12/27(월)', DATE('2024-12-27'), 1270, 2930, 50, 70, 70.1, 29.9
    UNION ALL
    SELECT '12/28(화)', DATE('2024-12-28'), 1570, 2750, 0, 0, 89.6, 10.4
) AS T
WHERE (P_DATE_FROM IS NULL OR P_DATE_FROM = '' OR OPERATION_DATE >= P_DATE_FROM)
  AND (P_DATE_TO IS NULL OR P_DATE_TO = '' OR OPERATION_DATE <= P_DATE_TO)
ORDER BY OPERATION_DATE;
    END IF;
END