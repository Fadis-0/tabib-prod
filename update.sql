CREATE OR REPLACE FUNCTION public.book_appointment(
    p_doctor_id uuid,
    p_patient_name text,
    p_patient_email text,
    p_patient_phone text,
    p_appointment_time timestamp with time zone,
    p_reason_for_visit text,
    p_status text DEFAULT 'pending'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
AS $
DECLARE
    v_patient_id uuid;
    v_appointment_id uuid;
BEGIN
    -- Check if patient exists, otherwise create a new one
    SELECT id INTO v_patient_id FROM public.patients WHERE email = p_patient_email;

    IF v_patient_id IS NULL THEN
        INSERT INTO public.patients (name, email, phone_number)
        VALUES (p_patient_name, p_patient_email, p_patient_phone)
        RETURNING id INTO v_patient_id;
    END IF;

    -- Create the appointment
    INSERT INTO public.appointments (doctor_id, patient_id, appointment_time, reason_for_visit, status)
    VALUES (p_doctor_id, v_patient_id, p_appointment_time, p_reason_for_visit, p_status)
    RETURNING id INTO v_appointment_id;

    RETURN v_appointment_id;
END;
$;
