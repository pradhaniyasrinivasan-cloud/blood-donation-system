from flask import Flask, render_template, request

app = Flask(__name__)

inventory = []
normal_queue = []
emergency_queue = []


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/inventory")
def inventory_page():
    return render_template("inventory.html")


@app.route("/normal")
def normal_page():
    return render_template("normal.html")


@app.route("/emergency")
def emergency_page():
    return render_template("emergency.html")


@app.route("/add_blood", methods=["POST"])
def add_blood():
    group = request.form["group"]
    units = int(request.form["units"])

    inventory.append({"group": group, "units": units})

    return "Blood added successfully"


@app.route("/normal_request", methods=["POST"])
def normal_request():
    name = request.form["name"]
    blood = request.form["blood"]

    normal_queue.append({"name": name, "blood": blood})

    return "Added to normal queue"


@app.route("/emergency_request", methods=["POST"])
def emergency_request():
    name = request.form["name"]
    blood = request.form["blood"]
    severity = int(request.form["severity"])

    patient = {"name": name, "blood": blood, "priority": severity}

    emergency_queue.append(patient)

    emergency_queue.sort(key=lambda x: x["priority"], reverse=True)

    return "Emergency patient added"


@app.route("/process")
def process():

    if emergency_queue:
        patient = emergency_queue.pop(0)

    elif normal_queue:
        patient = normal_queue.pop(0)

    else:
        return "No requests"

    for blood in inventory:
        if blood["group"] == patient["blood"] and blood["units"] > 0:
            blood["units"] -= 1
            return f"{patient['name']} received blood"

    return "Blood not available"


if __name__ == "__main__":
    app.run(debug=True)