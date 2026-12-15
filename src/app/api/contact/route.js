// Fail closed until a transactional sender and durable rate limiter are approved and configured.
export async function POST(){
 return Response.json({error:'Online contact is not currently available. Please use the email address on the contact page.'},{status:503,headers:{'Cache-Control':'no-store'}});
}
