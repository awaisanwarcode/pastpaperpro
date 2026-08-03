import { FaEye, FaShieldAlt, FaTrash } from "react-icons/fa"
import "./accounts.css"
import { useEffect, useState } from "react"
import { changeUserStatus, getAllAccounts, getFilteredData } from "../../../../ApiCalls/api_call";

export const Accounts = () => {
    let [accounts, setAccounts] = useState(null);
    useEffect(() => {
        getAllAccounts(setAccounts);
    }, []);

    let [filters, setFilters] = useState({
        role: "",
        accountType: "",
        accountVerified: ""
    });

    const applyFilters = () => {
        getFilteredData(filters, setFilters, setAccounts);
    }

    return (
        <section className="SA_AccountPg">
            <div className="filter_div">
                <select className="SA_Filter" value={filters.role} onChange={(e) => setFilters((prev) => ({ ...prev, ["role"]: e.target.value }))}>
                    <option value="">All Roles</option>
                    <option value="student">Student</option>
                    <option value="contributor">Contributor</option>
                </select>
                <select className="SA_Filter" value={filters.accountType} onChange={(e) => setFilters((prev) => ({ ...prev, ["accountType"]: e.target.value }))}>
                    <option value="">Account Type</option>
                    <option value="free">free</option>
                    <option value="premium">premium</option>
                </select>
                <select className="SA_Filter" value={filters.accountVerified} onChange={(e) => setFilters((prev) => ({ ...prev, ["accountVerified"]: e.target.value }))}>
                    <option value="">Status</option>
                    <option value="verified">Verified</option>
                    <option value="pending">Pending</option>
                    <option value="un-verified">Un-Verified</option>
                </select>
                <button onClick={() => applyFilters()}>
                    Apply
                </button>
            </div>
            <div className="SA_Accounts_Tbl_Cont">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Account Type</th>
                            <th>Status</th>
                            <th>Expires On</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            (accounts)
                                ?
                                accounts?.map((v, i) => (
                                    <tr key={i}>
                                        <td>{v.name}</td>
                                        <td>{v.email}</td>
                                        <td>{v.role}</td>
                                        <td>
                                            <select defaultValue={v.accountType}>
                                                <option value="free">Free</option>
                                                <option value="premium">Premium</option>
                                            </select>
                                        </td>
                                        <td>
                                            <select defaultValue={v.accountVerified} onChange={() => { changeUserStatus(v._id, setAccounts, e.target.value) }}>
                                                <option value="verified">Verified</option>
                                                <option value="pending">Pending</option>
                                                <option value="un-verified">Un-Verified</option>
                                            </select>
                                        </td>
                                        <td>
                                            {
                                                (true)
                                                    ?
                                                    <p>20/10/2027</p>
                                                    :
                                                    <></>
                                            }
                                        </td>
                                        <td>
                                            <div className="SA_Acc_Tbl_Action_Btn">
                                                {
                                                    (v.accountType === "premium")
                                                        ?
                                                        <>
                                                            <button onClick={() => window.open(v.paymentProofUrl)}><FaEye /></button>
                                                            <button><FaTrash /></button>
                                                        </>
                                                        :
                                                        <>
                                                            <button><FaTrash /></button>
                                                        </>
                                                }
                                            </div>
                                        </td>
                                    </tr>
                                ))
                                :
                                <></>
                        }
                    </tbody>
                </table>
            </div>
        </section>
    )
}