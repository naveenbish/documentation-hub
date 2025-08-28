const Steps = [
  {
    "Title": "SSH Into the Server",
    "content": "Log in as root with the password provided by your hosting provider:",
    "linuxCommand": "ssh root@<server-ip>"
  },
  {
    "Title": "Update the Server",
    "content": "Always update the package list and upgrade existing packages first:",
    "linuxCommand": "apt update && apt upgrade -y"
  },
  {
    "Title": "Create a New User",
    "content": "Create a new user (replace errorop with your username):",
    "linuxCommand": "adduser errorop"
  },
  {
    "Title": "SSH Into the Server",
    "content": "Assign a password for the new user:",
    "linuxCommand": "passwd errorop"
  },
  {
    "Title": "Create the wheel Group and Add User",
    "content": "Create the wheel group (if it doesn’t exist):",
    "linuxCommand": "groupadd -f wheel"
  },
  {
    "Title": "Add user to wheel group",
    "content": "Add the user to wheel:",
    "linuxCommand": "usermod -aG wheel errorop"
  },
  {
    "Title": "Grant wheel Group Sudo Access",
    "content": "Edit the sudoers file safely:",
    "linuxCommand": "visudo"
  },
  {
    "Title": "Uncomment or add this line:",
    "content": "Uncomment or add this line:",
    "linuxCommand": "%wheel ALL=(ALL) ALL"
  },
  {
    "Title": "Configure SSH Key Authentication",
    "content": "On your local machine, generate an RSA key pair if you don’t have one:",
    "linuxCommand": "ssh-keygen -t rsa -b 4096"
  },
  {
    "Title": "Copy the public key to the server:",
    "content": "Copy the public key to the server:",
    "linuxCommand": "ssh-copy-id -i ~/.ssh/id_rsa.pub errorop@<server-ip>"
  },
  {
    "Title": "Now you can log in without entering a password:",
    "content": "Now you can log in without entering a password:",
    "linuxCommand": "ssh errorop@<server-ip>"
  },
  {
    "Title": "Disable Root Login and Password Authentication",
    "content": "Edit the SSH daemon config:",
    "linuxCommand": "nano /etc/ssh/sshd_config"
  },
  {
    "Title": "Change or add the following lines:",
    "content": "Change or add the following lines:",
    "linuxCommand": "PermitRootLogin no PasswordAuthentication no"
  },
  {
    "Title": "Reload SSH:",
    "content": "Reload SSH:",
    "linuxCommand": "systemctl reload sshd"
  },
  {
    "Title": "Test Access",
    "content": "Open a new terminal and test logging in:",
    "linuxCommand": "ssh errorop@<server-ip>"
  },
]

const Summary = ["SSH into server as root.", "System updated (apt update && apt upgrade).", "New user created and password assigned.", "wheel group created and configured in sudoers.", "SSH key authentication (RSA) set up.", "Root login and password login disabled."]

const SetupUbuntuNewServer = () => {
  return (
    <section className="container m-auto my-10">
      <div className="space-y-4">
        {/* Heading */}
        <div className="text-3xl font-semibold underline">Set Up Ubuntu New Server</div>
        {/* Problem statement */}
        <div>
          When we deploy a new Ubuntu server, it usually comes with the root user and a password. Hackers immediately attempt brute-force attacks against root login.
          To harden the server, we set up a dedicated user with sudo privileges, configure SSH key authentication, and disable root login.
        </div>
        <div>
        </div>
      </div>
      <StepsComponent />
      <SummaryComponent />
    </section>
  )
}

const StepsComponent = () => {
  return (
    <section className="container m-auto my-10">
      <div className="flex flex-col gap-10">
        {/* Steps Section */}
        {Steps.map((step, index) => (
          <div key={index} className="flex flex-col gap-5">
            {/* Step Title */}
            < div className="text-3xl font-semibold underline" >step {index + 1}. {step.Title}</div>
            {/* Problem statement */}
            <div>
              {step.content}
            </div>
            <div className="rounded-md max-w-2xl bg-gray-300/30 px-10 py-5">
              {step.linuxCommand}
            </div>
          </div>
        ))}
      </div>
    </section >
  )
}

const SummaryComponent = () => {
  return (
    <section className="container m-auto my-10">
      <div className="text-2xl font-bold underline mb-5">Summary</div>
      <div className="flex flex-col gap-5 ml-10">
        {Summary.map((points, index) => (
          <ul key={index} className="list-disc">
            <li>{points}</li>
          </ul>
        ))}
      </div>
    </section>
  )
}

export default SetupUbuntuNewServer;
