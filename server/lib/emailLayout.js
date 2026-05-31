export const emailLayout = `
<div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; text-align: center;">
    
    <div style="max-width: 500px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); border: 1px solid #e0e0e0;">
        
        <div style="padding: 20px 0; border-bottom: 2px solid #00BCD4;">
            <h1 style="color: #333333; margin: 0; font-size: 24px;">🔑 Verification Code</h1>
        </div>

        <div style="padding: 30px;">
            <p style="color: #555555; font-size: 16px; line-height: 1.5; margin-bottom: 25px;">
                Please use the following One-Time Password (OTP) to complete your verification process. 
                <span style="font-weight: bold; color: #D32F2F;">This code is only valid for 10 minutes.</span>
            </p>

            <div style="background-color: #e0f7fa; border: 2px solid #00838f; padding: 15px 30px; border-radius: 6px; display: inline-block; margin-bottom: 30px;">
                <h2 style="color: #00838f; margin: 0; font-size: 38px; letter-spacing: 5px;">
                    <b style="font-weight: bold; user-select: text;">{otp}</b>
                </h2>
            </div>
            
            <p style="color: #777777; font-size: 14px; margin-top: 0; font-weight: 600;">
                **DO NOT SHARE THIS CODE WITH ANYONE.**
            </p>
        </div>

        <div style="background-color: #f9f9f9; padding: 15px; border-top: 1px solid #eeeeee; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;">
            <p style="color: #999999; font-size: 12px; margin: 0;">
                If you did not request this code, please ignore this email.
            </p>
        </div>
        
    </div>
</div>
`;