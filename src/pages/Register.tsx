import { useState } from "react";
import axios from "axios";
import { IonPage, IonContent, IonInput, IonButton, IonItem, IonLabel, IonHeader, IonToolbar, IonTitle, IonText, IonCard, IonCardHeader, IonCardContent, IonLoading, IonToast } from "@ionic/react";
import { useHistory } from "react-router";

const Register: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const history = useHistory();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", color: "primary" as "primary" | "danger" | "success" });

  const register = async () => {
    try {
      setError("");
      if (!email || !password) {
        setError("Please enter email and password");
        return;
      }
      const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!emailRegex.test(email)) {
        setError("Please enter a valid email address");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }

      setLoading(true);
      await axios.post("https://elearning-backend-sand.vercel.app/api/users/register", { email, password });
      setToast({ show: true, message: "Registration successful. Redirecting to login...", color: "success" });
      setTimeout(() => history.replace("/login"), 800);
    } catch (err: any) {
      const msg = err.response?.data?.message || "Registration failed";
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
          <IonTitle>Register</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
          <IonCardHeader>
            <IonTitle>Create Account</IonTitle>
            <p style={{ marginTop: 6, color: '#666' }}>Fill in your details</p>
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

            <IonButton expand="block" onClick={register} className="ion-margin-top">Register</IonButton>
            <p className="ion-text-center ion-margin-top">
              Already have an account? <a href="/login">Login</a>
            </p>
          </IonCardContent>
        </IonCard>

        <IonLoading isOpen={loading} message={loading ? 'Creating account...' : undefined} />
        <IonToast isOpen={toast.show} onDidDismiss={() => setToast(s => ({ ...s, show: false }))} message={toast.message} color={toast.color} duration={2600} />
      </IonContent>
    </IonPage>
  );
};

export default Register;
