import { useState, useEffect } from "react";
import styles from './LoginForm.module.css'
import { useNavigate } from 'react-router-dom';
import { setLoggedUser } from '../services/usersSlice'
import { useAppDispatch } from "../app/hooks";

const Login = () => {
    const [form , setForm] = useState({username: '', password: ''})
    const [error, setError] = useState('')
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token){
            console.log(token)
            fetch('http://127.0.0.1:8080/user/data', {
                headers: { Authorization: `Bearer ${token}`}
            })
            .then(res => res.json())
            .then(data => {
                if (data.valid){
                    console.log(data)
                    //setUser(data.user)
                    navigate('/home')
                } else{
                    localStorage.removeItem('token')
                }
            })
            .catch(() => {
                localStorage.removeItem('token')
            })
        }
    }, [navigate])

    const handleChange = (e: any) => {
        setForm({...form, [e.target.name]: e.target.value})
        setError('')
    }

    const handleSubmit = async (e: any) => {
        e.preventDefault()
        /*if(form.username == '' || form.password == '') {
            setError('Please fill in all fields')
            return
        }
        if(form.password.length < 5) {
            setError('Sua senha deve ter mais de 5 caracteres')
            return
        }
        if(!form.username.includes('@')) {
            setError('Digite um e-mail válido')
            return
        }
        try{
            const formData = new URLSearchParams()
            formData.append('username', form.username)
            formData.append('password', form.password)
            const res = await fetch('http://127.0.0.1:8080/user/token', {
                method: 'POST',
                headers: { 'Content-type': 'application/x-www-form-urlencoded' },
                body: formData.toString()
            });
            const data = await res.json()
            if (res.ok) {
                //setUser(data.user)
                localStorage.setItem('token', data.token)
                alert('Login realizado com sucesso')
                navigate('/')
            } else{
                setError(data.message || 'Erro ao fazer o login.')
            }
        } catch (err: any) {
            setError('Erro na conexão' + err)
        }*/
    }
    return (
        <section className={`${styles.backlogin} container-fluid expand-lg`}>
            <div className={`${styles.loginform} card`}>
                <a className={`${styles.title} my-5`} href="/"><h2>FiNX</h2></a>
                <form className={`${styles.form} card-body`} onSubmit={handleSubmit}>
                    <h2 className={`${styles.titleform}`}>Login</h2>
                    <input 
                    className={`form-control card-text my-2 ${styles.inputCustom}`}
                    type='text'
                    name="username"
                    placeholder='E-mail'
                    value={form.username}
                    onChange={handleChange}
                    />
                    <input 
                    className={`form-control card-text ${styles.inputCustom}`}
                    type="password"
                    name='password'
                    placeholder='Senha'
                    value={form.password}
                    onChange={handleChange}
                    />
                    <div className={styles.registerbutton}> Ainda não tem uma conta? <a href="/register">Registrar-se</a></div>
                    {error && <div className={`${styles.error} my-3`}>{error}</div>} 
                    <button className={`btn mt-4 ${styles.btnlogin}`} type='submit'>Entrar</button>
                </form>
            </div>
        </section>
    )
}



export default Login;