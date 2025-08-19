"use server"

export async function submitForm(prevState, formData) {
    const name = formData.get('name');
    console.log(name);
    return { message: `Xin chào ${name}!` };
};