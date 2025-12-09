import { useState } from "react";
import axios from "axios";
import {
  IonPage, IonContent, IonInput, IonButton,
  IonItem, IonLabel, IonHeader, IonToolbar, IonTitle, IonText,
  IonCard, IonCardHeader, IonCardContent, IonToast, IonLoading
} from "@ionic/react";
import { useAuth } from "../context/AuthContext";
import { useHistory } from "react-router";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { setToken } = useAuth();
  const history = useHistory();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", color: "primary" as "primary" | "danger" | "success" });

  const login = async () => {
    try {
      setError("");
      // basic client-side validation
      if (!email || !password) {
        setError("Please enter email and password");
        return;
      }
      const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!emailRegex.test(email)) {
        setError("Please enter a valid email address");
        return;
      }

      setLoading(true);
      const res = await axios.post("https://elearning-backend-sand.vercel.app/api/users/login", { email, password });
      setToken(res.data.token);
      setToast({ show: true, message: "Login successful", color: "success" });
      setTimeout(() => history.replace("/profile"), 600);
    } catch (err: any) {
      const msg = err.response?.data?.message || "Login failed";
      setError(msg);
      setToast({ show: true, message: msg, color: "danger" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Login</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonTitle>Welcome Back</IonTitle>
            <p style={{ marginTop: 6, color: '#666' }}>Login to your account</p>
          </IonCardHeader>
          <IonCardContent>
            <IonItem>
              <IonLabel position="floating">Email</IonLabel>
              <IonInput value={email} onIonChange={e => setEmail(e.detail.value ?? "")} type="email" />
            </IonItem>

            <IonItem>
              <IonLabel position="floating">Password</IonLabel>
              <IonInput value={password} onIonChange={e => setPassword(e.detail.value ?? "")} type="password" />
            </IonItem>

            {error && <IonText color="danger">{error}</IonText>}

            <IonButton expand="block" onClick={login} className="ion-margin-top">Login</IonButton>

            <p className="ion-text-center ion-margin-top">
              Don't have an account? <a href="/register">Register</a>
            </p>
          </IonCardContent>
        </IonCard>

        <IonLoading isOpen={loading} message={loading ? 'Logging in...' : undefined} />
        <IonToast isOpen={toast.show} onDidDismiss={() => setToast(s => ({ ...s, show: false }))} message={toast.message} color={toast.color} duration={2500} />
      </IonContent>
    </IonPage>
  );
};

export default Login;
